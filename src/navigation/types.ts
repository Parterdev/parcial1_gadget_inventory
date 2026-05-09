export type RootStackParamList = {
  List: undefined;
  Detail: {
    gadgetId: string;
  };
  Form:
    | {
        gadgetId?: string;
      }
    | undefined;
};