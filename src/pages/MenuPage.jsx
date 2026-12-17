import { useState } from 'react'
import PageHero from '../components/PageHero.jsx'
import { s } from '../tailwindStyles.js'

const drinks = [
  { name: 'Cloud Latte', detail: 'Espresso · oat milk · vanilla cloud', price: 6 },
  { name: 'Cocoa Tonic', detail: 'Cold brew · cacao · sparkling water', price: 7 },
  { name: 'Honey Cortado', detail: 'Double espresso · milk · wild honey', price: 6 },
  { name: 'Serein Espresso', detail: 'Chocolate · fig · long finish', price: 4 },
  { name: 'Plum Cold Brew', detail: 'Cold brew · plum · black tea', price: 7 },
  { name: 'Rose Flat White', detail: 'Espresso · milk · rose', price: 6 },
]

const sizes = ['Regular', 'Large']
const milks = ['Oat', 'Whole', 'Almond']
const paymentMethods = ['Cash', 'Card', 'Digital wallet']
const customerFields = [
  { label: 'Full name', name: 'name', type: 'text', autoComplete: 'name' },
  { label: 'Phone number', name: 'phone', type: 'tel', autoComplete: 'tel' },
  { label: 'Email address', name: 'email', type: 'email', autoComplete: 'email' },
]
const cardFields = [
  { label: 'Card number', name: 'cardNumber', inputMode: 'numeric', autoComplete: 'cc-number', maxLength: 19 },
  { label: 'Expiry date', name: 'expiry', placeholder: 'MM/YY', autoComplete: 'cc-exp', maxLength: 5 },
  { label: 'CVV', name: 'cvv', type: 'password', inputMode: 'numeric', autoComplete: 'cc-csc', maxLength: 4 },
]

function ChoiceGroup({ label, name, options, value, onChange, extra, className = s.optionGroup }) {
  return (
    <fieldset className={className}>
      <legend>{label}</legend>
      {options.map((option) => (
        <label className={s.optionChoice} key={option}>
          <input type="radio" name={name} value={option} checked={value === option} onChange={() => onChange(option)} />
          {option}{extra?.(option)}
        </label>
      ))}
    </fieldset>
  )
}

function CheckoutField({ label, name, data, onChange, ...inputProps }) {
  return (
    <label className={s.checkoutField}>
      {label}
      <input className={s.checkoutInput} name={name} value={data[name]} onChange={onChange} required {...inputProps} />
    </label>
  )
}

function MenuPage() {
  const [activeDrink, setActiveDrink] = useState(null)
  const [size, setSize] = useState('Regular')
  const [milk, setMilk] = useState('Oat')
  const [quantity, setQuantity] = useState(1)
  const [cart, setCart] = useState([])
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [orderConfirmation, setOrderConfirmation] = useState(null)
  const [orderCounter, setOrderCounter] = useState(1000)
  const [checkoutData, setCheckoutData] = useState({
    name: '',
    phone: '',
    email: '',
    fulfillment: 'Pickup',
    address: '',
    paymentMethod: 'Cash',
    cardNumber: '',
    expiry: '',
    cvv: '',
  })

  const openOrderOptions = (index) => {
    setActiveDrink(activeDrink === index ? null : index)
    setSize('Regular')
    setMilk('Oat')
    setQuantity(1)
  }

  const addToCart = () => {
    const drink = drinks[activeDrink]
    const sizeExtra = size === 'Large' ? 1 : 0
    const milkExtra = milk === 'Almond' ? 0.5 : 0
    const unitPrice = drink.price + sizeExtra + milkExtra

    setCart((currentCart) => [
      ...currentCart,
      {
        id: `${Date.now()}-${currentCart.length}`,
        name: drink.name,
        size,
        milk,
        quantity,
        unitPrice,
      },
    ])
    setActiveDrink(null)
  }

  const cartCount = cart.reduce((total, item) => total + item.quantity, 0)
  const cartTotal = cart.reduce((total, item) => total + item.unitPrice * item.quantity, 0)

  const updateCheckoutData = (event) => {
    const { name, value } = event.target
    setCheckoutData((current) => ({ ...current, [name]: value }))
  }

  const selectCheckoutOption = (name, value) => {
    setCheckoutData((current) => ({ ...current, [name]: value }))
  }

  const placeOrder = (event) => {
    event.preventDefault()
    setOrderConfirmation({
      orderNumber: `ST-${orderCounter + 1}`,
      name: checkoutData.name,
      fulfillment: checkoutData.fulfillment,
      paymentMethod: checkoutData.paymentMethod,
      total: cartTotal,
    })
    setOrderCounter((current) => current + 1)
    setCart([])
    setCheckoutOpen(false)
  }

  return (
    <main className={s.menuPage}>
      <PageHero className={s.menuHero} eyebrow="What we are pouring" title="THE CURRENT" accent="MENU." />
      <div className={s.drinkList}>
        <div className={s.cartBadge}>Cart ({cartCount})</div>
        {drinks.map((drink, index) => {
          const isActive = activeDrink === index

          return (
            <article className={s.drinkItem} key={drink.name}>
              <div className={s.drinkRow}>
                <span className={s.drinkNumber}>{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h2 className={s.drinkTitle}>{drink.name}</h2>
                  <p className={s.drinkDetail}>{drink.detail}</p>
                </div>
                <div className={s.drinkAction}>
                  <strong className={s.drinkPrice}>${drink.price}</strong>
                  <button className={s.orderButton} type="button" onClick={() => openOrderOptions(index)}>
                    {isActive ? 'Close' : 'Order'}
                  </button>
                </div>
              </div>

              {isActive && (
                <div className={s.orderOptions}>
                  <ChoiceGroup label="Size" name={`size-${index}`} options={sizes} value={size} onChange={setSize} extra={(option) => option === 'Large' && '(+$1)'} />
                  <ChoiceGroup label="Milk" name={`milk-${index}`} options={milks} value={milk} onChange={setMilk} extra={(option) => option === 'Almond' && '(+$0.50)'} />

                  <div className={s.quantityGroup}>
                    <span>Quantity</span>
                    <div className={s.quantityControl}>
                      <button type="button" onClick={() => setQuantity((current) => Math.max(1, current - 1))} aria-label="Decrease quantity">−</button>
                      <strong>{quantity}</strong>
                      <button type="button" onClick={() => setQuantity((current) => current + 1)} aria-label="Increase quantity">+</button>
                    </div>
                  </div>

                  <button className={s.addToCartButton} type="button" onClick={addToCart}>
                    Add to cart · ${((drink.price + (size === 'Large' ? 1 : 0) + (milk === 'Almond' ? 0.5 : 0)) * quantity).toFixed(2)}
                  </button>
                </div>
              )}
            </article>
          )
        })}

        {cart.length > 0 && (
          <section className={s.cartSummary} aria-label="Cart summary">
            <div className={s.cartDetails}>
              <h2>Your cart</h2>
              {cart.map((item) => (
                <p key={item.id}>
                  {item.quantity}× {item.name} · {item.size} · {item.milk}
                  <button type="button" onClick={() => setCart((current) => current.filter((cartItem) => cartItem.id !== item.id))}>Remove</button>
                </p>
              ))}
            </div>
            <div className={s.cartCheckout}>
              <strong>${cartTotal.toFixed(2)}</strong>
              <button className={s.checkoutButton} type="button" onClick={() => setCheckoutOpen(true)}>Checkout</button>
            </div>
          </section>
        )}

        {checkoutOpen && cart.length > 0 && (
          <section className={s.checkoutSection} aria-labelledby="checkout-title">
            <div className={s.checkoutHeading}>
              <span>Final step</span>
              <h2 id="checkout-title">Complete your order</h2>
            </div>
            <form className={s.checkoutForm} onSubmit={placeOrder}>
              <div className={s.checkoutGrid}>
                {customerFields.map((field) => (
                  <CheckoutField key={field.name} {...field} data={checkoutData} onChange={updateCheckoutData} />
                ))}
                <ChoiceGroup label="Order type" name="fulfillment" options={['Pickup', 'Delivery']} value={checkoutData.fulfillment} onChange={(option) => selectCheckoutOption('fulfillment', option)} className={s.checkoutFieldset} />
              </div>

              {checkoutData.fulfillment === 'Delivery' && (
                <CheckoutField label="Delivery address" name="address" data={checkoutData} onChange={updateCheckoutData} autoComplete="street-address" />
              )}

              <ChoiceGroup label="Payment method" name="paymentMethod" options={paymentMethods} value={checkoutData.paymentMethod} onChange={(option) => selectCheckoutOption('paymentMethod', option)} className={s.checkoutFieldset} />

              {checkoutData.paymentMethod === 'Card' && (
                <div className={s.checkoutGrid}>
                  {cardFields.map((field) => (
                    <CheckoutField key={field.name} {...field} data={checkoutData} onChange={updateCheckoutData} />
                  ))}
                </div>
              )}

              <div className={s.checkoutFooter}>
                <button className={s.cancelCheckoutButton} type="button" onClick={() => setCheckoutOpen(false)}>Back to cart</button>
                <button className={s.placeOrderButton} type="submit">Place order · ${cartTotal.toFixed(2)}</button>
              </div>
            </form>
          </section>
        )}

        {orderConfirmation && (
          <section className={s.orderConfirmation} aria-live="polite">
            <span>Order confirmed</span>
            <h2>Thank you, {orderConfirmation.name}!</h2>
            <p>Your order <strong>{orderConfirmation.orderNumber}</strong> has been placed for {orderConfirmation.fulfillment.toLowerCase()}.</p>
            <p>Payment: {orderConfirmation.paymentMethod} · Total: ${orderConfirmation.total.toFixed(2)}</p>
          </section>
        )}
      </div>
    </main>
  )
}

export default MenuPage

