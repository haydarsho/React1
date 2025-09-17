
import { useEffect,useState } from 'react';
import './App.css'
import axios from "axios"
import imgg1 from './assets/Снимок экрана 2025-09-16 235844.png'
import { Button, Modal } from "antd";

function App() {
let url = "http://localhost:3001/user";
let [users, setUsers] = useState([]);
  let [AddModal, setAddModal] = useState(false);
  let [inpAddCity, setInpAddCity] = useState("");
  let [inpAddName, setInpAddName] = useState("");
    let [inpAddStatus, setInpAddStatus] = useState("");
    let [inpAddPhone, setInpAddPhone] = useState("");
    let [EditModal, setEditModal] = useState(false);
  let [inpEditCity, setinpEditCity] = useState("");
  let [inpEditName, setInpEditName] = useState("");
  let [inpEditStatus, setInpEditStatus] = useState("");
  let [inpEditPhone, setInpEditPhone] = useState("");
  let [idx,setIdx]=useState(null);
  let [inpSearch,setSearch]=useState("");


async function get() {
  try {
    let {data} = await axios.get(url);
    setUsers(data);
  } catch (error) {
    console.error(error);
    
  }
}

async function deleteUser(id) {
    try {
      await axios.delete(`${url}/${id}`);
      get();
    } catch (error) {
      console.error(error);
    }
  }

     async function AddNewUser() {
      let newObj = {
        name:inpAddName,
        city:inpAddCity,
        status:inpAddStatus,
        phone:inpAddPhone,
      }
      try {
        await axios.post(url,newObj)
        get()
        setAddModal(false)
      } catch (error) {
        console.error(error); 
      }
    }

        function AddCancel() {
      setAddModal(false)
    }
     function EditCancel() {
      setEditModal(false)
    }

    function EditInfo(user) {
      setEditModal(true)
      setInpEditName(user.name)
      setinpEditCity(user.city)
      setInpEditStatus(user.status)
      setInpEditPhone(user.phone)
      setIdx(user.id)
    }

    async function EditUser() {
      try {
        let update = {
          name:inpEditName,
          city:inpEditCity,
          status:inpEditStatus,
          phone:inpEditPhone,
        }
        await axios.put(`${url}/${idx}`,update)
        get()
        setEditModal(false)
      } catch (error) {
        console.error(error);
        
      }
    }



useEffect(()=>{
 get();
},[])
  return (
    <>


         
      <Modal
        title="Add New"
        closable={{ "aria-label": "Custom Close Button" }}
        open={AddModal}
        onOk={AddNewUser}
        onCancel={AddCancel}
      >
        <input type="text"value={inpAddName}onChange={(e) => setInpAddName(e.target.value)}placeholder="Name"className="border mt-[20px] pr-[300px] p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpAddCity}onChange={(e) => setInpAddCity(e.target.value)}placeholder="City"className=" pr-[300px] mt-[20px] border p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpAddStatus}onChange={(e) => setInpAddStatus(e.target.value)}placeholder="Status"className="border mt-[20px] pr-[300px] p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpAddPhone}onChange={(e) => setInpAddPhone(e.target.value)}placeholder="Phone"className="border pr-[300px] mt-[20px] p-[8px] rounded-[20px] border-[grey]"/>
      </Modal>


        <Modal
        title="Edit"
        closable={{ "aria-label": "Custom Close Button" }}
        open={EditModal}
        onOk={EditUser}
        onCancel={EditCancel}
      >
        <input type="text"value={inpEditName}onChange={(e) => setInpEditName(e.target.value)}placeholder="Name"className="border mt-[20px] pr-[300px] p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpEditCity}onChange={(e) => setinpEditCity(e.target.value)}placeholder="City"className=" pr-[300px] mt-[20px] border p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpEditStatus}onChange={(e) => setInpEditStatus(e.target.value)}placeholder="Status"className="border mt-[20px] pr-[300px] p-[8px] rounded-[20px] border-[grey]"/>
        <br />
        <input type="text"value={inpEditPhone}onChange={(e) => setInpEditPhone(e.target.value)}placeholder="Phone"className="border pr-[300px] mt-[20px] p-[8px] rounded-[20px] border-[grey]"/>
      </Modal>


     <div className='flex items-center ml-[100px] justify-between w-[1300px]'>
      
   <h1 className='text-[25px] font-bold'>User List</h1>

   <div className='flex gap-[20px] items-center'>
    <Button   type="primary" onClick={()=>setAddModal(true)}>Add</Button>
    <img src={imgg1} alt="" />
   </div>

     </div>


   <div className='flex items-center  gap-[725px] mt-[40px] ml-[100px]'>


    <div className='flex gap-[30px]'>
     <select name="" id="" className='border p-[5px] pl-[20px] pr-[20px] rounded-[5px]'>
      <option value="">All Sattus</option>
      <option value="">Active</option>
      <option value="">InActive</option>
     </select>

     <select name="" id="" className='border p-[5px] pl-[20px] pr-[20px] rounded-[5px]'>
      <option value="">All Cites</option>
      <option value="">Active</option>
      <option value="">InActive</option>
     </select>
    </div>

    
 <input type="text" placeholder='Search' className='border p-[8px] pr-[100px]  rounded-[5px]' value={inpSearch} onChange={(e)=>setSearch(e.target.value)} />
   
   
   </div>

     
     <table className='w-[100%]   mt-[60px] ml-[100px]'>
      <thead>
        <tr>
          <th className='text-start text-[30px] text-[#46454594]'>Name</th>
          <th className='text-start text-[30px] text-[#46454594]'>City</th>
          <th className='text-start text-[30px] text-[#46454594]'>Status</th>
          <th className='text-start text-[30px] text-[#46454594]'>Phone</th>
          <th className='text-start text-[30px] text-[#46454594]'>Acrion</th>
        </tr>
      </thead>

    <tbody>

      {users.filter((e)=>e.name.toLowerCase().includes(inpSearch.toLowerCase())).map((e)=>{
        return (
          <tr key={e.id}>
           

         <td className='text-[20px] font-bold'>{e.name}</td>
         <td className='text-[15px] font-bold'>{e.city}</td>
         <div className='mt-[10px]'>
         <td   className={`text-[15px] font-bold p-[10px] items-center  text-center  w-[100px] rounded-[10px] text-white ${e.status.toLowerCase() === "active" ? "bg-[#3ed73e]" : "bg-[red]"}`} >{e.status} </td>
        </div>
         <td className='text-[15px] font-bold '>{e.phone}</td>
         
         
         <td>
          <div className='flex mt-[0px] gap-[20px]'>
          <button className="border border-[black] rounded-[8px] p-[5px] bg-[black] text-[red]" onClick={() => deleteUser(e.id)}>Delete</button>
            <Button   type="primary" className='rounded-[8px] ' onClick={()=>{
                setEditModal(true)
                setInpEditName(e.name)
                setinpEditCity(e.city)
                setInpEditStatus(e.status)
                setInpEditPhone(e.phone)
                setIdx(e.id)
              }}>Edit</Button>
          </div>
         </td>

          </tr>
        )
      })}
   
    </tbody>
     </table>

    </>
  )
}

export default App
