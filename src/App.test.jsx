import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders hello message", () => {
  render(<App />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
test("renders hello message 2", () => {
  render(<App />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
test("renders hello message 3", () => {
  render(<App />);
  expect(screen.getByText(/hello/i)).toBeInTheDocument();
});
