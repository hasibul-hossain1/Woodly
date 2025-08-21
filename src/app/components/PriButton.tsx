import React from 'react'

function PriButton({text}:{text:string}) {
  return (
    <button className="px-6 py-3 text-white bg-amber-600 hover:bg-amber-700 rounded-lg text-lg font-medium shadow-lg">
              {text}
    </button>
  )
}

export default PriButton