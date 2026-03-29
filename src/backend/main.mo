import Iter "mo:core/Iter";
import Order "mo:core/Order";
import Nat "mo:core/Nat";
import Text "mo:core/Text";
import Array "mo:core/Array";
import Runtime "mo:core/Runtime";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Principal "mo:core/Principal";
import MixinAuthorization "authorization/MixinAuthorization";
import AccessControl "authorization/access-control";

actor {
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  type PersonDetails = {
    name : Text;
    address : Text;
    phone : Text;
    email : Text;
  };

  type PackageSize = { #small; #medium; #large };

  type DeliveryType = { #express; #standard; #freight };

  type DistanceCategory = { #local; #regional; #national };

  type ShipmentStatus = {
    #pending;
    #picked_up;
    #in_transit;
    #out_for_delivery;
    #delivered;
  };

  type Shipment = {
    sender : PersonDetails;
    receiver : PersonDetails;
    packageWeight : Nat;
    packageSize : PackageSize;
    deliveryType : DeliveryType;
    distanceCategory : DistanceCategory;
    trackingNumber : Text;
    status : ShipmentStatus;
    createdAt : Time.Time;
    price : Nat;
  };

  module Shipment {
    public func compare(shipment1 : Shipment, shipment2 : Shipment) : Order.Order {
      Text.compare(shipment1.trackingNumber, shipment2.trackingNumber);
    };
  };

  type ContactMessage = {
    name : Text;
    email : Text;
    message : Text;
    timestamp : Time.Time;
  };

  module ContactMessage {
    public func compare(msg1 : ContactMessage, msg2 : ContactMessage) : Order.Order {
      Text.compare(msg1.email, msg2.email);
    };
  };

  type PriceCalculation = {
    weight : Nat;
    deliveryType : DeliveryType;
    distanceCategory : DistanceCategory;
  };

  // DRS Types
  type DRSDeliveryResult = { #pending; #delivered; #attempted; #failed };

  type DRSEntry = {
    trackingNumber : Text;
    deliveryResult : DRSDeliveryResult;
    note : Text;
  };

  type DRSStatus = { #draft; #active; #completed };

  type DeliveryRunSheet = {
    drsId : Text;
    date : Text;
    agentName : Text;
    agentPhone : Text;
    entries : [DRSEntry];
    status : DRSStatus;
    createdAt : Time.Time;
    totalShipments : Nat;
  };

  module DeliveryRunSheet {
    public func compare(d1 : DeliveryRunSheet, d2 : DeliveryRunSheet) : Order.Order {
      Text.compare(d1.drsId, d2.drsId);
    };
  };

  let shipments = Map.empty<Text, Shipment>();
  let contactMessages = Map.empty<Nat, ContactMessage>();
  let deliveryRunSheets = Map.empty<Text, DeliveryRunSheet>();

  var nextTrackingNumber = 100000;
  var nextDrsNumber = 1000;

  func getNewTrackingNumber() : Text {
    let trackingNumber = "IC" # nextTrackingNumber.toText();
    nextTrackingNumber += 1;
    trackingNumber;
  };

  func getNewDrsId() : Text {
    let drsId = "DRS" # nextDrsNumber.toText();
    nextDrsNumber += 1;
    drsId;
  };

  public shared ({ caller }) func createShipment(shipment : Shipment) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can create shipments");
    };
    let trackingNumber = getNewTrackingNumber();
    let newShipment : Shipment = {
      shipment with
      trackingNumber;
      status = #pending;
      createdAt = Time.now();
      price = calculateEstimatedPrice({
        weight = shipment.packageWeight;
        deliveryType = shipment.deliveryType;
        distanceCategory = shipment.distanceCategory;
      });
    };
    shipments.add(trackingNumber, newShipment);
    trackingNumber;
  };

  public query ({ caller }) func trackShipment(trackingNumber : Text) : async Shipment {
    switch (shipments.get(trackingNumber)) {
      case (null) { Runtime.trap("Shipment not found") };
      case (?shipment) { shipment };
    };
  };

  public query ({ caller }) func getAllShipments() : async [Shipment] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all shipments");
    };
    shipments.values().toArray().sort();
  };

  public shared ({ caller }) func updateShipmentStatus(trackingNumber : Text, newStatus : ShipmentStatus) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can update shipment status");
    };
    switch (shipments.get(trackingNumber)) {
      case (null) { Runtime.trap("Shipment not found") };
      case (?shipment) {
        let statusFlow = [(#pending, #picked_up), (#picked_up, #in_transit), (#in_transit, #out_for_delivery), (#out_for_delivery, #delivered)];
        let isValidTransition = statusFlow.any(func((from, to)) { shipment.status == from and newStatus == to });
        if (not isValidTransition) {
          Runtime.trap("Invalid status transition");
        };
        let updatedShipment = { shipment with status = newStatus };
        shipments.add(trackingNumber, updatedShipment);
      };
    };
  };

  public shared ({ caller }) func submitContactMessage(message : ContactMessage) : async () {
    let id = contactMessages.size();
    let newMessage : ContactMessage = {
      message with
      timestamp = Time.now();
    };
    contactMessages.add(id, newMessage);
  };

  public query ({ caller }) func getAllContactMessages() : async [ContactMessage] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view all contact messages");
    };
    contactMessages.values().toArray().sort();
  };

  // DRS Functions
  public shared ({ caller }) func createDRS(date : Text, agentName : Text, agentPhone : Text, trackingNumbers : [Text]) : async Text {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can create DRS");
    };
    let drsId = getNewDrsId();
    let entries : [DRSEntry] = trackingNumbers.map(func(tn) : DRSEntry {
      { trackingNumber = tn; deliveryResult = #pending; note = "" };
    });
    let drs : DeliveryRunSheet = {
      drsId;
      date;
      agentName;
      agentPhone;
      entries;
      status = #active;
      createdAt = Time.now();
      totalShipments = trackingNumbers.size();
    };
    deliveryRunSheets.add(drsId, drs);
    drsId;
  };

  public query ({ caller }) func getAllDRS() : async [DeliveryRunSheet] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can view DRS");
    };
    deliveryRunSheets.values().toArray().sort();
  };

  public query ({ caller }) func getDRS(drsId : Text) : async DeliveryRunSheet {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized");
    };
    switch (deliveryRunSheets.get(drsId)) {
      case (null) { Runtime.trap("DRS not found") };
      case (?drs) { drs };
    };
  };

  public shared ({ caller }) func updateDRSEntry(drsId : Text, trackingNumber : Text, result : DRSDeliveryResult, note : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized");
    };
    switch (deliveryRunSheets.get(drsId)) {
      case (null) { Runtime.trap("DRS not found") };
      case (?drs) {
        let updatedEntries = drs.entries.map(func(e : DRSEntry) : DRSEntry {
          if (e.trackingNumber == trackingNumber) {
            { e with deliveryResult = result; note }
          } else { e };
        });
        let updated = { drs with entries = updatedEntries };
        deliveryRunSheets.add(drsId, updated);
      };
    };
  };

  public shared ({ caller }) func closeDRS(drsId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized");
    };
    switch (deliveryRunSheets.get(drsId)) {
      case (null) { Runtime.trap("DRS not found") };
      case (?drs) {
        let updated = { drs with status = #completed };
        deliveryRunSheets.add(drsId, updated);
      };
    };
  };

  func calculateEstimatedPrice(priceCalc : PriceCalculation) : Nat {
    let baseRate = switch (priceCalc.distanceCategory) {
      case (#local) { 75 };
      case (#regional) { 55 };
      case (#national) { 250 };
    };

    let weightRate = if (priceCalc.weight <= 5) { 500 } else {
      baseRate * (priceCalc.weight / 5) + 500;
    };

    weightRate * baseRate / 10_000;
  };
};
