import React from 'react'
import Card from './component/card'
 const App = () => {
  return (
    <div className='Parentcard'>
      <Card user="Shubham Jangid" age={18} img="https://plus.unsplash.com/premium_photo-1794203767177-776cabbbc270?q=80&w=928&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
      <Card user="Krishna jangid" age={20} img="https://plus.unsplash.com/premium_photo-1736777746284-57ad30a9473b?w=1000&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" />
    </div>
  )
}
export default App