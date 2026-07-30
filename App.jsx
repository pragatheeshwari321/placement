import { useEffect, useState } from "react";
import axios from "axios";

function App() {

const [comp,setComp]=useState("");
const [pack,setPack]=useState("");
const [name,setName]=useState("");
const [dept,setDept]=useState("");
const [status,setStatus]=useState("");

const [students,setStudents]=useState([]);

const [id,setId]=useState("");

const getData=async()=>{

const res=await axios.get("http://localhost:5000/");

setStudents(res.data.data);

}

useEffect(()=>{
getData();
},[])

const createData=async()=>{

const place={
comp,
pack,
name,
dept,
status
}

await axios.post("http://localhost:5000/create",place);

alert("Added Successfully");

getData();

setComp("");
setPack("");
setName("");
setDept("");
setStatus("");

}

const deleteData=async(id)=>{

await axios.delete(`http://localhost:5000/delete/${id}`);

alert("Deleted");

getData();

}

const editData=(item)=>{

setComp(item.comp);
setPack(item.pack);
setName(item.name);
setDept(item.dept);
setStatus(item.status);
setId(item._id);

}

const updateData=async()=>{

const place={
comp,
pack,
name,
dept,
status
}

await axios.put(`http://localhost:5000/update/${id}`,place);

alert("Updated");

getData();

setComp("");
setPack("");
setName("");
setDept("");
setStatus("");
setId("");

}

return(
<div align="center">

<h1>Placement CRUD</h1>

<input
placeholder="Company Name"
value={comp}
onChange={(e)=>setComp(e.target.value)}
/>

<br/><br/>

<input
placeholder="Package"
value={pack}
onChange={(e)=>setPack(e.target.value)}
/>

<br/><br/>

<input
placeholder="Student Name"
value={name}
onChange={(e)=>setName(e.target.value)}
/>

<br/><br/>

<input
placeholder="Department"
value={dept}
onChange={(e)=>setDept(e.target.value)}
/>

<br/><br/>

<input
placeholder="Status"
value={status}
onChange={(e)=>setStatus(e.target.value)}
/>

<br/><br/>

{id===""?
<button onClick={createData}>Add</button>
:
<button onClick={updateData}>Update</button>
}

<br/><br/>

<table border="1" cellPadding="10">

<thead>

<tr>

<th>Company</th>
<th>Package</th>
<th>Name</th>
<th>Dept</th>
<th>Status</th>
<th>Update</th>
<th>Delete</th>

</tr>

</thead>

<tbody>

{
students.map((item)=>(

<tr key={item._id}>

<td>{item.comp}</td>
<td>{item.pack}</td>
<td>{item.name}</td>
<td>{item.dept}</td>
<td>{item.status}</td>

<td>

<button onClick={()=>editData(item)}>
Update
</button>

</td>

<td>

<button onClick={()=>deleteData(item._id)}>
Delete
</button>

</td>

</tr>

))
}

</tbody>

</table>

</div>
)

}

export default App;