import React from 'react'


const Pricing = () => {
  return (
    <div className="flex justify-center gap-8 mt-8">
      <div className="border p-6 rounded-lg">
        <h3 className="text-2xl">Basic</h3>
        <p className="text-3xl">$9/mo</p>
        <ul>
          <li>Unlimited proposals</li>
          <li>Basic AI templates</li>
        </ul>
      </div>
      <div className="border p-6 rounded-lg bg-blue-100">
        <h3 className="text-2xl">Pro</h3>
        <p className="text-3xl">$19/mo</p>
        <ul>
          <li>Everything in Basic</li>
          <li>Advanced customization</li>
          <li>Priority support</li>
        </ul>
      </div>
    </div>
  )
}

export default Pricing
