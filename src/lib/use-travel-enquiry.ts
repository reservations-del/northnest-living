import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitTravelEnquiry } from "./travel-enquiry.functions";

export function useTravelEnquiry() {
  const submit = useServerFn(submitTravelEnquiry);
  return useMutation({ mutationFn: submit });
}
