export type FieldType = "text" | "email" | "number" | "textarea" | "checkbox";

export type FormField = {
  id: string;
  type: FieldType;
  label: string;
  required: boolean;
};

export type BuilderState = {
  title: string;
  color: string;
  fields: FormField[];
  revision: number;
};

export const fieldLabels: Record<FieldType, string> = {
  text: "Short text",
  email: "Email address",
  number: "Number",
  textarea: "Long text",
  checkbox: "Checkbox",
};

export const initialState: BuilderState = {
  title: "Client Intake Form",
  color: "#80263C",
  revision: 0,
  fields: [
    {
      id: "field-1",
      type: "text",
      label: "Full name",
      required: true,
    },
    {
      id: "field-2",
      type: "email",
      label: "Email address",
      required: true,
    },
  ],
};

export type BuilderAction =
  | { type: "ADD_FIELD"; field: FormField }
  | { type: "REMOVE_FIELD"; id: string }
  | { type: "UPDATE_LABEL"; id: string; label: string }
  | { type: "TOGGLE_REQUIRED"; id: string }
  | { type: "REORDER_FIELDS"; fields: FormField[] }
  | { type: "UPDATE_TITLE"; title: string }
  | { type: "UPDATE_COLOR"; color: string }
  | { type: "RESET" }
  | {
      type: "LOAD_TEMPLATE";
      title: string;
      color: string;
      fields: FormField[];
    };

export function builderReducer(
  state: BuilderState,
  action: BuilderAction,
): BuilderState {
  switch (action.type) {
    case "ADD_FIELD":
      return {
        ...state,
        fields: [...state.fields, action.field],
      };

    case "REMOVE_FIELD":
      return {
        ...state,
        fields: state.fields.filter((field) => field.id !== action.id),
      };

    case "UPDATE_LABEL":
      return {
        ...state,
        fields: state.fields.map((field) =>
          field.id === action.id ? { ...field, label: action.label } : field,
        ),
      };

    case "TOGGLE_REQUIRED":
      return {
        ...state,
        fields: state.fields.map((field) =>
          field.id === action.id
            ? { ...field, required: !field.required }
            : field,
        ),
      };

    case "REORDER_FIELDS":
      return {
        ...state,
        fields: action.fields,
      };

    case "UPDATE_TITLE":
      return {
        ...state,
        title: action.title,
      };

    case "UPDATE_COLOR":
      return {
        ...state,
        color: action.color,
      };

    case "RESET":
      return {
        ...initialState,
        revision: state.revision + 1,
      };

    default:
      return state;
  }
}
