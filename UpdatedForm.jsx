import {useState,useEffect} from 'react'
import {useParams,useNavigate} from 'react-router-dom'
import {useStudentStore} from './useStudentStore'
export default function UpdateForm(){
    const {id}=useParams();
    const navigate=useNavigate();
    const {students,updateRecord,loading:isLoading}=useStudentStore();
    const [formData,setFormData]=useState({
        section:"",
        roll_number:"",
        name:"",
        marks:""
    });
    useEffect(()=>{
        const currentStudent=students.find((s)=>String(s.id)===String(id));
        if(currentStudent){
            // Synchronize the edit form when the selected student or loaded records change.
            // eslint-disable-next-line react-hooks/set-state-in-effect
            setFormData({
                section:currentStudent.section,
                roll_number:currentStudent.roll_number,
                name:currentStudent.name,
                marks:currentStudent.marks
            });
        }
    },[id,students]);
    const handleChange=(e)=>{
        const{name,value}=e.target;
        setFormData((prev)=>({...prev,[name]:value}));
    };
    const handleSubmit=async(e)=>{
        e.preventDefault();
        const updatedData={...formData,marks:Number(formData.marks)};
        await updateRecord(id,updatedData);
        navigate('/students');
    };
    return(
        <div className='hf fyc p3 bg71' style={{position:"fixed",top:"0",left:"0",width:"100%"}}>
            <h2>Update record</h2>
            <form onSubmit={handleSubmit} className='bg70 p4 br2' style={{width:"275px"}}>
                <button type='button' className='bg31' onClick={()=>navigate('/students')} style={{marginLeft:"auto",display:"block"}}>Cancel</button>
                <div className='form-group'>
                    <label>Roll Number</label>
                    <input type='text' name='roll_number' value={formData.roll_number} onChange={handleChange} required/>
                </div>
                <div>
                    <label>Section</label>
                    <input type='text' name='section' value={formData.section} onChange={handleChange} required/>
                </div>
                <div>
                    <label>Name</label>
                    <input type='text' name='name' value={formData.name} onChange={handleChange} required/>
                </div>
                <div>
                    <label>Marks</label>
                    <input type='number' name='marks' value={formData.marks} onChange={handleChange} required/>
                </div>
                <button type='submit' className='bg50 mt2' disabled={isLoading}>{isLoading?"Updating...":"Update"}</button>
            </form>
        </div>
    );
}