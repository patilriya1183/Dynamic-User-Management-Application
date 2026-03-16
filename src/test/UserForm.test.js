import { render, screen, fireEvent } from "@testing-library/react";
import UserForm from "./components/UserForm";

test("form inputs and submission", () => {
  const addUser = jest.fn();
  render(<UserForm addUser={addUser} />);

  const nameInput = screen.getByPlaceholderText("Name");
  const roleInput = screen.getByPlaceholderText("Role");
  const submitButton = screen.getByText(/Add User/i);

  fireEvent.change(nameInput, { target: { value: "Alice" } });
  fireEvent.change(roleInput, { target: { value: "Admin" } });
  fireEvent.click(submitButton);

  expect(addUser).toHaveBeenCalledWith({ name: "Alice", role: "Admin" });
});