import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { Suspense } from "react";
import Layout from "..";

// ✅ mock lazy icons
vi.mock("@mui/icons-material/GitHub", () => ({
  default: () => <svg data-testid="github-icon" />,
}));

vi.mock("@mui/icons-material/LinkedIn", () => ({
  default: () => <svg data-testid="linkedin-icon" />,
}));

// helper
const renderWithSuspense = (ui: React.ReactElement) =>
  render(<Suspense fallback={<div>loading</div>}>{ui}</Suspense>);

describe("Layout", () => {
  it("renders header content", async () => {
    renderWithSuspense(
      <Layout>
        <div>Child Content</div>
      </Layout>,
    );

    expect(await screen.findByText("Teleport Assessment")).toBeInTheDocument();

    expect(
      screen.getByText("Flight Schedule Management System"),
    ).toBeInTheDocument();
  });

  it("renders children", async () => {
    renderWithSuspense(
      <Layout>
        <div data-testid="child">Child Content</div>
      </Layout>,
    );

    expect(await screen.findByTestId("child")).toBeInTheDocument();
  });

  it("renders footer content", async () => {
    renderWithSuspense(
      <Layout>
        <div />
      </Layout>,
    );

    expect(
      await screen.findByText("By, Soikat Chakrabarty"),
    ).toBeInTheDocument();
  });

  it("renders github and linkedin links", async () => {
    renderWithSuspense(
      <Layout>
        <div />
      </Layout>,
    );

    const links = screen.getAllByRole("link");

    expect(links[0]).toHaveAttribute(
      "href",
      "https://github.com/soikat-san/teleport-assessment",
    );

    expect(links[1]).toHaveAttribute(
      "href",
      "https://www.linkedin.com/in/soikat11/",
    );
  });

  it("renders icons", async () => {
    renderWithSuspense(
      <Layout>
        <div />
      </Layout>,
    );

    expect(await screen.findByTestId("github-icon")).toBeInTheDocument();
    expect(screen.getByTestId("linkedin-icon")).toBeInTheDocument();
  });
});
