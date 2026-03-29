import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export interface ContactMessage {
    name: string;
    email: string;
    message: string;
    timestamp: Time;
}
export type Time = bigint;
export interface Shipment {
    status: ShipmentStatus;
    packageSize: PackageSize;
    trackingNumber: string;
    packageWeight: bigint;
    createdAt: Time;
    distanceCategory: DistanceCategory;
    deliveryType: DeliveryType;
    sender: PersonDetails;
    price: bigint;
    receiver: PersonDetails;
}
export interface PersonDetails {
    name: string;
    email: string;
    address: string;
    phone: string;
}
export enum DeliveryType {
    express = "express",
    freight = "freight",
    standard = "standard"
}
export enum DistanceCategory {
    national = "national",
    local = "local",
    regional = "regional"
}
export enum PackageSize {
    large = "large",
    small = "small",
    medium = "medium"
}
export enum ShipmentStatus {
    picked_up = "picked_up",
    pending = "pending",
    out_for_delivery = "out_for_delivery",
    in_transit = "in_transit",
    delivered = "delivered"
}
export enum UserRole {
    admin = "admin",
    user = "user",
    guest = "guest"
}
export interface backendInterface {
    assignCallerUserRole(user: Principal, role: UserRole): Promise<void>;
    createShipment(shipment: Shipment): Promise<string>;
    getAllContactMessages(): Promise<Array<ContactMessage>>;
    getAllShipments(): Promise<Array<Shipment>>;
    getCallerUserRole(): Promise<UserRole>;
    isCallerAdmin(): Promise<boolean>;
    submitContactMessage(message: ContactMessage): Promise<void>;
    trackShipment(trackingNumber: string): Promise<Shipment>;
    updateShipmentStatus(trackingNumber: string, newStatus: ShipmentStatus): Promise<void>;
}
