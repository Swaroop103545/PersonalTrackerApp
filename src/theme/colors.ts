interface Palette {
  text: {
    secondary: string;
    error: string;
    success: string;
  };
  background: {
    default: string;
    card: string;
    lightCard: string;
    input: string;
  };
  common: {
    primary: string;
    white: string;
    black: string;
  };
}

export const colors: Palette = {
  text: {
    secondary: "#9EB7A8",
    error: "#A65552",
    success: "#2F8F4A",
  },
  background: {
    default: "#111714",
    card: "#1C2620",
    lightCard: "#29382F",
    input: "#1F2937",
  },
  common: {
    primary: "#38E07B",
    white: "#FFFFFF",
    black: "#111714",
  },
};

export default { colors };
