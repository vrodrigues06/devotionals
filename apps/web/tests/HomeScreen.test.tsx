import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";

import type { DailyDevotionalWebState } from "../src/hooks/useDailyDevotionalWeb";
import { HomeScreen } from "../src/screens/HomeScreen";

const createHookState = (): DailyDevotionalWebState => ({
  devotional: {
    id: "hope",
    verse: "The Lord is my shepherd.",
    reference: "Psalm 23:1",
    reflection: "Walk slowly through the verse and answer with trust."
  },
  emptyMessage: null,
  errorMessage: null,
  isLoading: false,
  status: "not_started",
  today: new Date("2026-03-11T12:00:00.000Z"),
  start: vi.fn<() => Promise<void>>(),
  complete: vi.fn<() => Promise<void>>()
});

afterEach(() => {
  cleanup();
});

describe("HomeScreen", () => {
  it("renders the devotional library with the daily reading entry", () => {
    const onOpenReading = vi.fn();

    render(
      <HomeScreen devotionalState={createHookState()} onOpenReading={onOpenReading} />
    );

    fireEvent.click(screen.getByText("Abrir leitura"));

    expect(screen.getAllByText("Biblioteca")).toHaveLength(2);
    expect(screen.getByText("Hope")).toBeTruthy();
    expect(screen.getByText("Seu encontro diario com a Palavra")).toBeTruthy();
    expect(onOpenReading).toHaveBeenCalledTimes(1);
  });

  it("shows the in-progress session messaging in the library layout", () => {
    render(
      <HomeScreen
        devotionalState={{
          ...createHookState(),
          status: "in_progress"
        }}
        onOpenReading={vi.fn()}
      />
    );

    expect(screen.getByText("Conclua depois da reflexao")).toBeTruthy();
    expect(screen.getByText("18/30")).toBeTruthy();
  });

  it("shows the completed message in the footer when reading is done", () => {
    render(
      <HomeScreen
        devotionalState={{
          ...createHookState(),
          status: "completed"
        }}
        onOpenReading={vi.fn()}
      />
    );

    expect(screen.getByText("Seu progresso ficou salvo.")).toBeTruthy();
    expect(screen.getByText("30/30")).toBeTruthy();
  });

  it("shows an empty state banner when no devotional is available", () => {
    render(
      <HomeScreen
        devotionalState={{
          ...createHookState(),
          devotional: null,
          emptyMessage: "Nenhum devocional esta disponivel no momento."
        }}
        onOpenReading={vi.fn()}
      />
    );

    expect(screen.getByText("Nenhum devocional esta disponivel no momento.")).toBeTruthy();
    expect(screen.queryByText("Abrir leitura completa")).toBeNull();
  });
});
