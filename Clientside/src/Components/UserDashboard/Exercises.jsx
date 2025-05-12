
import style from '../../assets/css/dashboard.module.css'
import React, { useEffect,useState,useRef } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import UserDashboardLayout from './UserDashboardLayout';
const Exercises = () => {
     const modalRef = useRef(null);
      var editmodelOpen=useRef(null);
      var userLogin=JSON.parse(window.localStorage.getItem("userData"))?._id;
     var openModal = () => {
        if (modalRef.current) {
          modalRef.current.classList.add('show');
          modalRef.current.style.display = 'block';
          document.body.classList.add('modal-open');
          document.body.style.overflow = 'hidden';
       
        }
      };
       var closeModal = () => {
          if (modalRef.current) {
              modalRef.current.classList.remove('show');
              modalRef.current.style.display = 'none';
              document.body.classList.remove('modal-open');
              document.body.style.overflow = '';
          }}
          var[exercise,SetExecise]=useState({
            user_id:"",
            workout_category: "",
            exercise_name:"",
            sets:null,    
            reps:null,  
            Weight:null,
            notes:null, 
            status:null,
            date:null
          })
        var inputHandle=(e)=>{
        SetExecise({...exercise,[e.target.name]:e.target.value})
        }
       var addExercise = (e) => {
            e.preventDefault();
            exercise.user_id=userLogin;
            axios.post('http://localhost:4000/addexercise',exercise)
            .then(() => {
              SetExecise({
                workout_category: "",
                exercise_name:"",
                sets:"",    
                reps:"",  
                Weight:"",
                notes:"", 
                status:"",
                date:""
              })
              closeModal();
                toast.success("The Exercise is added successfully .", { position: "top-right", autoClose: 3000,theme: "dark", });
          });
        }
          // for fetch the Execrise data
          var [fetchExercises,setExercises]=useState([])
          var fetchExercise=()=>{
            axios.get(`http://localhost:4000/fetchexercise/${userLogin}`).then((resp)=>{
                console.log(resp.data)
                setExercises(resp.data)
                
            })
          }
          // for update the status
          var updateStatus = (id, status) => {
            axios.put(`http://localhost:4000/updateExecriseStatus/${id}`, { status:status})
              .then(() => {
               toast.success(" update status is succesfully.", {
                   position: "top-right", autoClose: 3000 ,theme: "dark",});
               ;})}

         var sortbycategory=(e)=>{
if(e.target.value === ""){
  fetchExercise();
}else{
  var selectedCategory = e.target.value;
  axios.get(`http://localhost:4000/fetchexercisebycategory/${userLogin}/${selectedCategory}`).then((resp)=>{
    setExercises(resp.data)
   

    })
}


}
var fetchBydate=(e)=>{
  if(e.target.value === ""){
    fetchExercise();
  }else{
    var selectedDate = e.target.value;
    axios.get(`http://localhost:4000/fetchexercisebydate/${userLogin}/${selectedDate}`).then((resp)=>{
      setExercises(resp.data)
      
  
      })
} 
}
// for prevent the user to select the previous date !
const setMinDate = () => {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();

  const formattedDate = `${yyyy}-${mm}-${dd}`;

  const dateInput = document.getElementById('date');
  if (dateInput) {
    dateInput.setAttribute('min', formattedDate);
  }
};
var[editExercise,SeteditExercise]=useState({})
var editModalOpen = (id) => {
  if (editmodelOpen.current) {
    editmodelOpen.current.classList.add('show');
    editmodelOpen.current.style.display = 'block';
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  
     axios.get(`http://localhost:4000/findExercise/${id}`).then((resp)=>{
      SeteditExercise(resp.data)
     
     })
  }
};
  var closeEditModal = () => {
    if (editmodelOpen.current) {
      editmodelOpen.current.classList.remove('show');
      editmodelOpen.current.style.display = 'none';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
      
       
    }
    
  }; 
       
  var EditTinputHandle=(e)=>{
    SeteditExercise({...editExercise,[e.target.name]:e.target.value})
    }

   
    var edit_Execrise=(e)=>{
      e.preventDefault()
      axios.put(`http://localhost:4000/updateexercise/${editExercise._id}`,editExercise ).then(()=>fetchExercise(),

         closeEditModal(),
            toast.success("The exercise is updated successfully .", { position: "top-right", autoClose: 3000,theme: "dark", })
      
     
    );
  }
  // for search the meal/nutrition by food item
  var  [query,Setquery]=useState("")
  var searchByexecriseName = async()=>{
    await axios.get(`http://localhost:4000/searchByexercise/${userLogin}/search?q=${query}`).then((resp)=>{
      setExercises(resp.data);
      
    })
  }
  //for delete
  var delexecrise=(id)=>{
   
   axios.delete(`http://localhost:4000/deleteexercise/${id}`).then(()=>{
      toast.error(" The Execrise data is deleted succesfully.", {
                position: "top-right", autoClose: 3000 ,theme: "dark",});
                fetchExercise();      
   })
  }

          useEffect(()=>{
           if(query.length === 0){
            fetchExercise();
            setMinDate();
            return;
           }
       searchByexecriseName();},
          [query]);
// for pagination
  const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = fetchExercises.slice(indexOfFirstItem, indexOfLastItem);
  
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(fetchExercises.length / itemsPerPage); i++) {
      pageNumbers.push(i);
    }
       // for view the data 
   var viewmodel=useRef(null);
   var viewModalOpen=(id)=>{
    if (viewmodel.current) {
      viewmodel.current.classList.add('show');
      viewmodel.current.style.display = 'block';
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      axios.get(`http://localhost:4000/findExercise/${id}`).then((resp)=>{
        SeteditExercise(resp.data)
    
       })
    }
   }
   var closeviewModal = () => {
    if (viewmodel.current) {
      viewmodel.current.classList.remove('show');
      viewmodel.current.style.display = 'none';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
      
     
    }
  }; 

  return (
    <>
       <UserDashboardLayout>
       <div className=' container-fluid'>
                    <div>
                        <div className="card">
                            <div className='card-header bg-danger text-white'><h3>Execrises Information</h3></div>
                            <div className='container'>
                              <div className="row mt-2">
                                  <div className="col ">
                                
                             
                              <select name="workout_category" onChange={
                              sortbycategory
                              }  className="form-control">
                                 <option value="">Select Execrise Category</option>
        <option hidden>Select your Exercise Category</option>
        <option value="strength_training">Strength Training</option>
    <option value="aerobics">Aerobics</option>
   
    <option value="balance exercises">Balance Exercises</option>
    <option value="cardio exercise">Cardio Exercise</option>
    <option value="functional training">Functional Training</option>
    <option value="stretching">Stretching</option>
    <option value="flexibility training">Flexibility Training</option>
    <option value="yoga">Yoga</option>
    <option value="anaerobic exercise">Anaerobic Exercise</option>
    <option value="circuit training">Circuit Training</option>
    <option value="gyms">Gyms</option>
    <option value="pilates">Pilates</option>
    <option value="running">Running</option>
    <option value="tai_chi">Tai Chi</option>
    <option value="walking">Walking</option>
      </select>
                                  </div>
       
                                
                                  <div className="col ">
                                
           <input type="date" onChange={fetchBydate} className="form-control" />
                                    </div>
                       </div>
                       </div>
                            <div className="card-body table-responsive">
                    
                                <div className="d-flex justify-content-between align-items-center mb-3">
                                    <div className="input-group">
                                    <input type="text" class="form-control" id="searchPassenger" placeholder="Search for execrise..." value={query} onChange={(e)=>{
					Setquery(e.target.value)}}  />
                                        <div className="input-group-append">
                                       
                                            <button className='btn btn-danger' onClick={()=>openModal()}>new</button>
                                        </div>
                                    </div>
                                 
                                   
                                </div>
                
                                <table className="table table-striped "  >
                                    <thead>
                                        <tr>
                                        
                                            <th>Execrise Name</th>
                                            <th>Date</th>
                                            <th>Category</th>
                                            <th>Status</th>

                                            <th>Action</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                    {fetchExercises.length===0?(
                          
                          <tr className='text-center'>
                           <td colSpan="4">No data available</td> 
                           </tr>
                        
                         ):
                             (
                              currentItems.map((con,index)=>(
                                 <tr key={index}>
                                     <td>{con.exercise_name}</td>
                                   
                                     <td>{con.date}</td>
                                     <td>{con.workout_category}</td>
                                     <td>
<select
 name='status'
 id="mealStatus"
 className="form-control"
 value={con.status} 
 onChange={(e) => updateStatus(con._id, e.target.value)}
>
 <option hidden>{con.status}</option>
 <option value="" hidden>Select your status</option> 
  <option value="Not Started">Not Started</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
  <option value="On Hold">On Hold</option>
  <option value="Cancelled">Cancelled</option>
</select>
</td>                  
  <td className='d-flex justify-content-center align-items-center'>
                                     <button className='btn btn-danger btn-sm mr-1 mx-1' onClick={()=>{
                                         delexecrise(con._id)
                                     }}>
                                     <i class='bx bx-trash' ></i>
                                     </button>
                                     <button className='btn btn-primary btn-sm mr-1 mx-1' onClick={()=>{
                                         editModalOpen(con._id)
                                     }}>
                                     <i class='bx bx-edit-alt'></i>
                                     </button>
                                     <button className='btn btn-secondary btn-sm mr-1 mx-1' onClick={()=>{
                                         viewModalOpen(con._id)
                                     }}>
                                    <i class='bx bx-info-circle'></i>
                                     </button>
                                  </td>
                           
                                 </tr>
                                ))
                             )
                         }</tbody>
                                </table>
                            </div>
                         {fetchExercises.length > 0 && (
                 <div className={`container  mt-3 pt-2 ${style.pagination} `}>
                   <nav >
                    <ul className="pagination justify-content-center">
                      <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                        <button onClick={() => paginate(currentPage - 1)} className="page-link">
                          Previous
                        </button>
                      </li>
                      {pageNumbers.map(number => (
                        <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
                          <button onClick={() => paginate(number)} className="page-link bg-danger border-0">
                            {number}
                          </button>
                        </li>
                      ))}
                      <li className={`page-item ${currentPage === pageNumbers.length ? 'disabled' : ''}`}>
                        <button onClick={() => paginate(currentPage + 1)} className="page-link">
                          Next
                        </button>
                      </li>
                    </ul>
                  </nav>
                 </div>
                 )} 
                        </div>
       </div>
           
           
                </div>
                {/* for add the data */}
                  <div className={`${style.model} modal fade mt-5`} id="addPassengerModal" ref={modalRef}>
                                  <div className={`modal-dialog `}>
                                    <div className="modal-content">
                                      <div className='modal-header bg-danger'>
                                        <h5 className= 'modal-title text-white' id="addPassengerModalLabel">
                                          Execises
                                        </h5>
                                        <button type="button" class="btn-close" onClick={()=>{closeModal()}}></button>
                                      </div>
                                      <div className="modal-body">
                                      <form onSubmit={addExercise}>
      
                                      <div className="row  p-2 ">
        <div class="col">
          <label>Exercise Name</label>
          <input type="text" className="form-control"  placeholder="Exerise Name" name='exercise_name' aria-label="First name" value={exercise.exercise_name} onChange={inputHandle}/>
       
        
        </div>
        </div>
        <div className="row p-2 ">
            <div className="col">
            <label>Set</label>
          <input type="text" className="form-control"  placeholder="sets" name='sets' value={exercise.sets} aria-label="First name" onChange={inputHandle}/>
       
            </div>
            <div className="col">
            <label>reps</label>
          <input type="text" className="form-control"  placeholder="reps" name='reps' value={exercise.reps} aria-label="First name" onChange={inputHandle}/>
       
            </div>
        </div>
        <div className="row p-2 ">
            <div className="col">
            <label>Weight</label>
          <input type="text" className="form-control"   value={exercise.Weight}placeholder="Weight" name='Weight' aria-label="First name" onChange={inputHandle}/>
       
            </div>
            <div className="col">
            <label>Status</label>
            <select
  name='status'
  id="exerciseStatus"
  className="form-control"
  onChange={inputHandle}
  value={exercise.status}
>
  <option value="" hidden>Select your status</option> 
  <option value="Not Started">Not Started</option>
  <option value="In Progress">In Progress</option>
  <option value="Completed">Completed</option>
  <option value="On Hold">On Hold</option>
  <option value="Cancelled">Cancelled</option>
</select>
            </div>
        </div>
        <div className="row p-2 ">
        <div className="col">
            <label>Date</label>
          <input type="Date" className="form-control"  id="date"  placeholder="Exerise Name"onChange={inputHandle} name='date' aria-label="First name"  value={exercise.date}/>
       
            </div>
        <div className="col">
        <label>Execrise Category</label>
        <select name="workout_category"  value={exercise.workout_category} onChange={inputHandle}  className="form-control">
        <option hidden>Select your Exercise Category</option>
        <option value="strength_training">Strength Training</option>
    <option value="aerobics">Aerobics</option>
   
    <option value="balance exercises">Balance Exercises</option>
    <option value="cardio exercise">Cardio Exercise</option>
    <option value="functional training">Functional Training</option>
    <option value="stretching">Stretching</option>
    <option value="flexibility training">Flexibility Training</option>
    <option value="yoga">Yoga</option>
    <option value="anaerobic exercise">Anaerobic Exercise</option>
    <option value="circuit training">Circuit Training</option>
    <option value="gyms">Gyms</option>
    <option value="pilates">Pilates</option>
    <option value="running">Running</option>
    <option value="tai_chi">Tai Chi</option>
    <option value="walking">Walking</option>
      </select>
        </div>
      
      </div>
    <div className="row">
        <div className="col">
        <div class="form-floating">
  <textarea class="form-control" onChange={inputHandle} placeholder="Leave a note here" id="floatingTextarea2" name='notes' style={{"height": "100px"}}> </textarea>
  <label for="floatingTextarea2">Notes</label>
</div>
        </div>
    </div>
      
      <div class="modal-footer">
          
          <button type="submit" class="btn btn-danger">Save changes</button>
          <button type="button" class="btn btn-secondary" data-bs-dismiss="modal" onClick={()=>{
            closeModal()
          }}>Close</button>
        </div>
      </form>
                                       
                                        
                                      </div>
                                    </div>
                                  </div>
                
                                </div>
 <div className={`${style.model} modal fade mt-5`} id="addPassengerModal" ref={editmodelOpen}>
   <div className={`modal-dialog `}>
                                                              <div className="modal-content">
                                                                <div className='modal-header bg-danger'>
                                                                  <h5 className='modal-title text-white' id="addPassengerModalLabel">
                                                                     Edit Execrise
                                                                  </h5>
                                                                  <button type="button" class="btn-close" onClick={()=>{closeEditModal()}}></button>
                                                                </div>
                                                                <div className="modal-body">
                    
  
                                                                <form onSubmit={edit_Execrise} >
      
      <div className="row  p-2 ">
<div class="col">
<input type="hidden" readOnly name='user_id'  value={editExercise.user_id}/>
<label>Exercise Name</label>
<input type="text" className="form-control" value={editExercise.exercise_name}  name='exercise_name' aria-label="First name" onChange={EditTinputHandle}/>


</div>
</div>
<div className="row p-2 ">
<div className="col">
<label>Set</label>
<input type="text" className="form-control"   name='sets'  value={editExercise.sets} aria-label="First name" onChange={EditTinputHandle}/>

</div>
<div className="col">
<label>reps</label>
<input type="text" className="form-control"   value={editExercise.reps} name='reps' aria-label="First name" onChange={EditTinputHandle}/>

</div>
</div>
<div className="row p-2 ">
<div className="col">
<label>Weight</label>
<input type="text" className="form-control" value={editExercise.Weight} name='Weight' aria-label="First name" onChange={EditTinputHandle}/>

</div>
<div className="col">
<label>Status</label>
<select
name='status'
id="exerciseStatus"
className="form-control"
onChange={EditTinputHandle}
>
<option value="" hidden>{editExercise.status}</option> 
<option value="Not Started">Not Started</option>
<option value="In Progress">In Progress</option>
<option value="Completed">Completed</option>
<option value="On Hold">On Hold</option>
<option value="Cancelled">Cancelled</option>
</select>
</div>
</div>
<div className="row p-2 ">
<div className="col">
<label>Date</label>
<input type="Date" className="form-control"  id="date"  placeholder="Exerise Name"onChange={EditTinputHandle}name='date' aria-label="First name"/>

</div>
<div className="col">
<label>Execrise Category</label>
<select name="workout_category" onChange={EditTinputHandle}  className="form-control">
<option hidden>{editExercise.workout_category}</option>
<option value="strength_training">Strength Training</option>
<option value="aerobics">Aerobics</option>

<option value="balance exercises">Balance Exercises</option>
<option value="cardio exercise">Cardio Exercise</option>
<option value="functional training">Functional Training</option>
<option value="stretching">Stretching</option>
<option value="flexibility training">Flexibility Training</option>
<option value="yoga">Yoga</option>
<option value="anaerobic exercise">Anaerobic Exercise</option>
<option value="circuit training">Circuit Training</option>
<option value="gyms">Gyms</option>
<option value="pilates">Pilates</option>
<option value="running">Running</option>
<option value="tai_chi">Tai Chi</option>
<option value="walking">Walking</option>
</select>
</div>

</div>
<div className="row">
<div className="col">
<div class="form-floating">
<textarea class="form-control" onChange={EditTinputHandle} value={editExercise.notes} placeholder="Leave a note here" id="floatingTextarea2" name='notes' style={{"height": "100px"}}></textarea>
<label for="floatingTextarea2">Notes</label>
</div>
</div>
</div>

<div class="modal-footer">

<button type="submit" class="btn btn-danger">Save changes</button>
<button type="button" class="btn btn-secondary" data-bs-dismiss="modal" onClick={()=>{
closeEditModal()
}}>Close</button>
</div>
</form>
                                                                  
                                                                </div>
                                                              </div>
                                                            </div>
                                          
                                                          </div>
 <div
  className= 'mt-5 modal fade'
  id="addPassengerModal"
  ref={viewmodel}
  tabIndex="-1"
  aria-labelledby="addPassengerModalLabel"
  aria-hidden="true"
>
  <div className="modal-dialog modal-lg">
    <div className="modal-content shadow rounded-4 border-0">
      <div className={`modal-header bg-danger text-white rounded-top-4`}>
        <h5 className="modal-title fw-bold text-white" id="addPassengerModalLabel">
          View Exercise Data
        </h5>
        <button
          type="button"
          className="btn-close btn-close-white"
          onClick={() => {
            closeviewModal();
          }}
        ></button>
      </div>

      <div className="modal-body bg-light">
        <div className="container">
          <div className="row mb-3">
            <div className="col">
              <strong>Exercise Name:</strong>
              <p>{editExercise.exercise_name}</p>
            </div>
            <div className="col">
              <strong>Workout Category:</strong>
              <p>{editExercise.workout_category}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col">
              <strong>Sets:</strong>
              <p>{editExercise.sets}</p>
            </div>
            <div className="col">
              <strong>Reps:</strong>
              <p>{editExercise.reps}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col">
              <strong>Weight:</strong>
              <p>{editExercise.Weight}</p>
            </div>
            <div className="col">
              <strong>Date:</strong>
              <p>{editExercise.date}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col">
              <strong>Status:</strong>
              <p>{editExercise.status}</p>
            </div>
          </div>

          <div className="row">
            <div className="col">
              <strong>Notes:</strong>
              <p className="text-muted">{editExercise.notes}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="modal-footer bg-white rounded-bottom-4">
        <button
          type="button"
          className="btn btn-outline-danger"
          data-bs-dismiss="modal"
          onClick={() => {
            closeviewModal();
          }}
        >
          Close
        </button>
      </div>
    </div>
    
  </div>
  
</div>
</UserDashboardLayout>
       
                            
    </>
  )
}

export default Exercises
