import { render, screen, fireEvent } from "@testing-library/react";
import App from "../App";

test("renders header text", () => {
  render(<App />);
  const headerElement = screen.getByText(/React Internship Project/i);
  expect(headerElement).toBeInTheDocument();
});

test("renders navigation links", () => {
  render(<App />);
  expect(screen.getByText(/Home/i)).toBeInTheDocument();
  expect(screen.getByText(/Add User/i)).toBeInTheDocument();
});