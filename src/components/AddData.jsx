import React from 'react'
import { getDatabase, ref, set } from 'firebase/database'
import { app } from '../../Firebase'


const AddData = () => {
  const handleAddData = (name,usn,branch) => {
    console.log(name, usn, branch)
    const db = getDatabase(app)
    set(ref(db,`students/${usn}`),{stdname:name,stdbranch:branch})
  }
  return (
    <div>
    <h1>Add Data
      </h1>
      <button onClick={() => { handleAddData('pxy', '035', 'CSBS') }} className='bg-blue-500 text-white p-2 rounded-md'>Add Data</button>
    </div>
  )
}

export default AddData