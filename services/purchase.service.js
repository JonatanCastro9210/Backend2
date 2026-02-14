export const purchaseCart = async (cart, user) => {
    
    let total = 0;
    let productosSinStock = [];

    for (const item of cart.products) {

        if (item.product.stock >= item.quantity) {
            item.product.stock -= item.quantity;
            total += item.product.price * item.quantity;
            await item.product.save();
        } else {
            productosSinStock.push(item.product._id);
        }
    }

    const ticket = await ticketRepository.createTicket({
        code: crypto.randomUUID(),
        amount: total,
        purchase: user.eamil
    });

    return ( ticket, productosSinStock );
};