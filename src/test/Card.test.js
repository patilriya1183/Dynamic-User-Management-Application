import { render, screen } from "@testing-library/react";
import Card from "./components/Card";

test("renders card title and description", () => {
  render(<Card title="Test User" description="Admin" />);
  expect(screen.getByText("Test User")).toBeInTheDocument();
  expect(screen.getByText("Admin")).toBeInTheDocument();
});