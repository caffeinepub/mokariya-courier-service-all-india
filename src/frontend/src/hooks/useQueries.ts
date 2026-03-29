import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { ContactMessage, Shipment } from "../backend";
import type { ShipmentStatus } from "../backend";
import { useActor } from "./useActor";

export function useAllShipments() {
  const { actor, isFetching } = useActor();
  return useQuery<Shipment[]>({
    queryKey: ["shipments"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllShipments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useTrackShipment(trackingNumber: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Shipment | null>({
    queryKey: ["shipment", trackingNumber],
    queryFn: async () => {
      if (!actor || !trackingNumber) return null;
      try {
        return await actor.trackShipment(trackingNumber);
      } catch {
        return null;
      }
    },
    enabled: !!actor && !isFetching && !!trackingNumber,
    retry: false,
  });
}

export function useCreateShipment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (shipment: Shipment) => {
      if (!actor) throw new Error("Not connected");
      return actor.createShipment(shipment);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
}

export function useUpdateShipmentStatus() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      trackingNumber,
      status,
    }: { trackingNumber: string; status: ShipmentStatus }) => {
      if (!actor) throw new Error("Not connected");
      return actor.updateShipmentStatus(trackingNumber, status);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
}

export function useAllContactMessages() {
  const { actor, isFetching } = useActor();
  return useQuery<ContactMessage[]>({
    queryKey: ["contact-messages"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllContactMessages();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSubmitContactMessage() {
  const { actor } = useActor();
  return useMutation({
    mutationFn: async (message: ContactMessage) => {
      if (!actor) throw new Error("Not connected");
      return actor.submitContactMessage(message);
    },
  });
}

export function useIsAdmin() {
  const { actor, isFetching } = useActor();
  return useQuery<boolean>({
    queryKey: ["is-admin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useMyShipments() {
  const { actor, isFetching } = useActor();
  return useQuery<Shipment[]>({
    queryKey: ["my-shipments"],
    queryFn: async () => {
      if (!actor) return [];
      return (actor as any).getMyShipments();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCancelShipment() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (trackingNumber: string) => {
      if (!actor) throw new Error("Not connected");
      return (actor as any).cancelShipment(trackingNumber);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["my-shipments"] });
      queryClient.invalidateQueries({ queryKey: ["shipments"] });
    },
  });
}
