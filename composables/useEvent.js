import * as generic from "../event";
import * as nesselwang from "../event-nesselwang";
import * as immenstadt from "../event-immenstadt";

export const useGenericEvent = async () => {
  return { registration: null, ...generic };
};

// Vom Layout "gabel" des competitions-layer erwartet
export const useEvent = useGenericEvent;

export const useNesselwangEvent = async () => {
  return { registration: null, ...nesselwang };
};

export const useImmenstadtEvent = async () => {
  return { registration: null, ...immenstadt };
};
