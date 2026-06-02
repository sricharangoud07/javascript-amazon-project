import {addToCart, cart, loadFromStorage} from '../../data/cart.js'

describe('test suit: addToCart', () => {
    it('adds an esisting product to the cart', () => {

    });

    it('adds a new product to the cart', () => {
        spyOn(localStorage, 'setItem');

        spyOn(localStorage, 'getItem').and.callFake(() => {
            return JSON.stringify([]);
        });
        loadFromStorage();
        addToCart('3ebe75dc-64d2-4137-8860-1f5a963e534b');
        expect(cart.length).toEqual(1);
        expect(localStorage.setItem).toHaveBeenCalledTimes(1);
    });
});