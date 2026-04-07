import { render, screen, fireEvent } from "@testing-library/react";

import { describe, it, expect } from "vitest";

import { ShoppingCart } from "../components/ShoppingCart";


describe("ShoppingCart", () => {

    it("increments quantity", () => {
        render(<ShoppingCart />)

        fireEvent.click(screen.getByLabelText("Add Item1 to the cart"));

        const inc = screen.getByLabelText("Increase quantity")

        fireEvent.click(inc)

        expect(screen.getByText("2")).toBeInTheDocument();
    })

     it("decrements quantity", () => {
        render(<ShoppingCart />)

        fireEvent.click(screen.getByLabelText("Add Item1 to the cart"));

        const dec = screen.getByLabelText("Decrease quantity")

        fireEvent.click(dec)

        expect(screen.queryByText(`<span>
  Item1
   - $
  200
</span>`)).not.toBeInTheDocument();
    })

    it("removes item", () => {
        render(<ShoppingCart />)

        fireEvent.click(screen.getByLabelText("Add Item1 to the cart"));

        fireEvent.click( screen.getByText("Remove"))

        expect(screen.queryByText("Item1")).not.toBeInTheDocument();
    })

})