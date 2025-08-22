import { ReactNode } from 'react'

function PriButton({children}:{children:ReactNode}) {
  return (
    <button className="btn text-white bg-amber-600 hover:bg-amber-700">
              {children}
    </button>
  )
}

export default PriButton