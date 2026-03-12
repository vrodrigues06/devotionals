import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { DailyDevotionalWebState } from "../src/hooks/useDailyDevotionalWeb";

const devotionalState: DailyDevotionalWebState = {
  devotional: {
    id: "quiet-trust",
    verse: "Be still, and know that I am God.",
    reference: "Psalm 46:10",
    reflection: "Stillness is not passivity. It is the deliberate act of surrendering control."
  },
  emptyMessage: null,
  errorMessage: null,
  isLoading: false,
  status: "not_started",
  today: new Date("2026-03-10T12:00:00.000Z"),
  start: vi.fn<() => Promise<void>>(),
  complete: vi.fn<() => Promise<void>>()
};

vi.mock("@expo-google-fonts/open-sans", () => ({
  OpenSans_400Regular: {},
  OpenSans_600SemiBold: {},
  OpenSans_700Bold: {},
  useFonts: () => [true]
}));

vi.mock("@expo-google-fonts/cormorant-garamond", () => ({
  CormorantGaramond_600SemiBold: {}
}));

vi.mock("../src/hooks/useDailyDevotionalWeb", () => ({
  useDailyDevotionalWeb: () => devotionalState
}));

afterEach(() => {
  cleanup();
});

describe("App", () => {
  it("opens the reading screen from the library card and returns back home", async () => {
    const App = (await import("../App")).default;

    render(<App />);

    fireEvent.click(screen.getByText("Abrir leitura"));
    expect(screen.getByText("Quiet Trust")).toBeTruthy();

    fireEvent.click(screen.getByText("Voltar para biblioteca"));
    expect(screen.getAllByText("Biblioteca")).toHaveLength(2);
  });
});
