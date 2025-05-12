import style from '../../assets/css/dashboard.module.css'
import React, { useEffect,useState,useRef } from 'react'
import axios from 'axios';
import { toast } from 'react-toastify';
import UserDashboardLayout from './UserDashboardLayout'
import ExportButtons from './ExportButtons';

const Progress = () => {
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
  const [progress, setProgress] = useState({
                        userId: '', 
                        weight: '',
                        chest: '',   
                        waist: '',
                        hips: '',
                        arms: '',
                        legs: '',
                        runTime: '', 
                        squatMax: '', 
                        benchPressMax: '',
                        deadliftMax: '',
                        notes: '', 
                        dateDay:''
                      });       
                  
                      
                          
var addProgress = (e) => {
 e.preventDefault();
 var myDate = new Date();
  var year = myDate.getFullYear();
  var month = String(myDate.getMonth() + 1).padStart(2, '0');
   var dayOfMonth = String(myDate.getDate()).padStart(2, '0');
  var weekday = new Intl.DateTimeFormat('en-US', { weekday: 'long' }).format(myDate);
   var formattedDateWithWeekday = `${weekday}, ${year}-${month}-${dayOfMonth}`;
    progress.userId=userLogin;
progress.dateDay=formattedDateWithWeekday;
                        axios.post('http://localhost:4000/addprogress', progress)
.then(()=> {
 toast.success("Progress Added successfully!.", { position: "top-right", autoClose: 3000,theme: "dark", });
 closeModal();
setProgress({
    userId: '', 
       weight: '',
     chest: '',   
    waist: '',
    hips: '',
     arms: '',
      legs: '',
      runTime: '', 
    squatMax: '', 
     benchPressMax: '',
      deadliftMax: '',
       notes: '', 
 })
 })
 }   
 const handleInput = (e) => {
  setProgress({
 ...progress, [e.target.name]: e.target.value});};
 
 var [fetchProgress,SetfetchProgress]=useState([])
var fetchProgressData=()=>{
axios.get(`http://localhost:4000/fetchprogress/${userLogin}`).then((resp)=>{
  SetfetchProgress(resp.data)
})
}


var delProgress=(id)=>{
  axios.delete(`http://localhost:4000/deleteprogress/${id}`).then(()=>{})
}
var [editProgress,Seteditprogress]=useState({})
var viewmodel=useRef(null);
var viewModalOpen=(id)=>{
 if (viewmodel.current) {
   viewmodel.current.classList.add('show');
   viewmodel.current.style.display = 'block';
   document.body.classList.add('modal-open');
   document.body.style.overflow = 'hidden';
   axios.get(`http://localhost:4000/findprogress/${id}`).then((resp)=>{
     Seteditprogress(resp.data)
 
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
var editModalOpen = (id) => {
  if (editmodelOpen.current) {
    editmodelOpen.current.classList.add('show');
    editmodelOpen.current.style.display = 'block';
    document.body.classList.add('modal-open');
    document.body.style.overflow = 'hidden';
  
     axios.get(`http://localhost:4000/findprogress/${id}`).then((resp)=>{
      Seteditprogress(resp.data)
     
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
  Seteditprogress({...editProgress,[e.target.name]:e.target.value})
  }
  var Editprogress=(e)=>{
    e.preventDefault();
    axios.put(`http://localhost:4000/updateprogress/${editProgress._id}`,editProgress ).then(()=>fetchProgress(),

    closeEditModal(),
       toast.success("The Progress is updated successfully .", { position: "top-right", autoClose: 3000,theme: "dark", })
 

);
  }

  //search 
 
  useEffect(()=>{
    fetchProgressData();
  });
  return (
    <>
      <UserDashboardLayout>
           <div className={` container-fluid ${style.mainbox} `}>
                          <div className='header'>
                    
                              <div className="card">
                                  <div className='card-header bg-danger text-white'>
                                    <h3>progress Information</h3>
                                  </div>
                               
                                  <div className="card-body table-responsive">
                                  <div className="mb-4">
        {userLogin && <ExportButtons userId={userLogin} />}
      </div>
                                      <div className="d-flex justify-content-between align-items-center mb-3">
                                          <div className="input-group">
                                          <input type="text" class="form-control" id="searchPassenger" placeholder="Search for execrise..."  />
                                              <div className="input-group-append">
                                                                                        
                                                  <button className='btn btn-danger' onClick={()=>openModal()}>new</button>
                                              </div>
                                          </div>
                                       
                                         
                                      </div>
                      
                                      <table className="table table-striped "  >
                                          <thead>
                                              <tr>
                                              
                                                  <th>Weight</th>
                                                 
                                                  <th>Run Time</th>
                                                  <th>Date</th>
                                                  <th>Action</th>
                                              </tr>
                                          </thead>
                                          <tbody>
                                    {fetchProgress.length===0?(
                          
                          <tr className='text-center'>
                           <td colSpan="4">No data available</td> 
                           </tr>
                        
                         ):
                             (
                              fetchProgress.map((con,index)=>(
                                 <tr key={index}>
                                     <td>{con.weight}</td>
                                   
                                     <td>{con.runTime}</td>
                                     
                                     <td>{con.dateDay}</td>
                        <td className='d-flex justify-content-center align-items-center'>
                                     <button className='btn btn-danger btn-sm mr-1 mx-1' onClick={()=>{
                                         delProgress(con._id)
                                     }}>
                                     <i class='bx bx-trash' ></i>
                                     </button>
                                     <button className='btn btn-primary btn-sm mr-1 mx-1 ' onClick={()=>{
                                         editModalOpen(con._id)
                                     }}>
                                     <i class='bx bx-edit-alt'></i>
                                     </button>
                                     <button className='btn btn-secondary btn-sm mr-1 mx-1   ' onClick={()=>{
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
                
                              </div>
             </div>
                 
                 
                      </div>
  <div className=' modal fade mt-5' id="addPassengerModal" ref={modalRef}>
  <div className={`modal-dialog `}>
 <div className="modal-content">
  <div className=' modal-header bg-danger'>
 <h5 className=' modal-title text-white' id="addPassengerModalLabel">
 Progress Tracking  </h5>
 <button type="button" class="btn-close" onClick={()=>{closeModal()}}></button>
   </div>
  <div className="modal-body">
  <form onSubmit={addProgress}>
  <div className="row p-2 ">
<div className="col">
<label>Weight</label>

<input
          type="text"
          placeholder="Weight"
          className="form-control"
          onChange={handleInput}
          name="weight"
          value={progress.weight}
        />

</div>
<div className="col">
<label>Chest</label>
<input
          type="text"
          placeholder="Chest"
          onChange={handleInput}
             className="form-control"
          name="chest"
          value={progress.chest}
        />
</div>
</div>
<div className="row p-2">
  <div className="col">
  <label>Waist</label>
  <input
          type="text"
          placeholder="Waist"
          value={progress.waist}
          onChange={handleInput}
          name="waist"
             className="form-control"
        />
     
       
 
  </div>
  <div className="col">
  <label>Hips</label>   
  <input
          type="text"
          placeholder="Hips"
          value={progress.hips}
             className="form-control"
          onChange={handleInput}
          name="hips"/>
  </div>
</div>
<div className="row p-2 ">
    <div className="col">
    <label>Arms</label>
        <input
          type="text"
          value={progress.arms}
          placeholder="Arms"
          onChange={handleInput}
          name="arms"
             className="form-control"
        />
        </div>
        <div className="col">
        <label>Legs</label>
        <input
          type="text"
          value={progress.legs}
          placeholder="Legs"
          onChange={handleInput}
          name="legs"
             className="form-control"
        /></div>
      </div>
      <div className="row p-2">
        <div className="col">
        <label>Run Time</label>
        <input
          type="text"
          value={progress.runTime}
          placeholder="Run Time (in minutes)"
          onChange={handleInput}
          name="runTime"
            className="form-control"
        />
      </div>
      <div className="col">
      <label>Squat Max </label>
        <input
           value={progress.squatMax}
          type="text"
          placeholder="Squat Max (kg)"
          onChange={handleInput}
          name="squatMax"
            className="form-control"
        />
        </div>
        </div>
       <div className="row p-2">
      
        <div className="col">
        <label>Bench Press </label>
        <input
           value={progress.benchPressMax}
          type="text"
          placeholder="Bench Press Max (kg)"
          onChange={handleInput}
          name="benchPressMax"
            className="form-control"
        />
        </div>
        <div className="col">
        <label>Deadlift </label>
        <input
           value={progress.deadliftMax}
          type="text"
          placeholder="Deadlift Max (kg)"
          onChange={handleInput}
          name="deadliftMax"
            className="form-control"
        /></div>
        </div>
       <div className="row p-2">
       <div className="col">
       <div class="form-floating">
       <textarea class="form-control" placeholder="Leave a note here" id="floatingTextarea2" name='notes' onChange={handleInput}    value={progress.notes} style={{"height": "100px"}}></textarea>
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
<div className='modal fade mt-5' id="addPassengerModal" ref={viewmodel}>
    <div className={`modal-dialog `}>
 <div className="modal-content">
  <div className=' modal-header bg-danger'>
<h5 className=' modal-title text-white' id="addPassengerModalLabel">
   view Execrises Data</h5>
                                                      
        <button type="button" class="btn-close" onClick={()=>{  closeviewModal()()}}></button>
                                                                                                                                                </div>
   <div className="modal-body">
   <div className="container">
    <div className="row p-2 ">
      <div className="col">
      <h5>Day and Date : {editProgress.dateDay}</h5>
      </div>
                                                                          
 </div>
<div className="row p-2">
  <div className="col">
    <h5>weight : {editProgress.weight} kg</h5>
  </div>
  <div className="col">
 <h5> Chest: {editProgress.chest} cm</h5>
  </div>
</div>
<div className="row p-2">

  <div className="col">
 <h5> Hips: {editProgress.hips} cm</h5>
  </div>
  <div className="col">
    <h5>Arms : {editProgress.arms} cm</h5>
  </div>
</div>
<div className="row p-2">
 
  <div className="col">
 <h5> Legs: {editProgress.legs} cm</h5>
  </div>
  <div className="col">
 <h5> Run Time: {editProgress.runTime} mints</h5>
  </div>

</div>

<div className="row p-2">
 
  <div className="col">
 <h5> squat Max: {editProgress.squatMax} kg </h5>
  </div>
  <div className="col">
 <h5> bench Press Max: {editProgress.benchPressMax} kg</h5>
  </div>
 
</div>
<div className="row p-2">
 
  <div className="col">
 <h5> Deadlift Max: {editProgress.deadliftMax} kg </h5>
  </div>

 
</div>
<div className="row p-2">
 
  <div className="col">
 <h5>  Notes </h5>
 <p>{editProgress.notes}</p>
  </div>

 
</div>
 <div class="modal-footer">
                                                          
                                                        
  <button type="button" class="btn btn-danger" data-bs-dismiss="modal" onClick={()=>{
                                                           closeviewModal()
                                                          }}>Close</button>
                                                        </div>       
                                                                   
    </div>
                                                        </div>
                                                        </div>
                                                                                                                                                
                                                      </div>
                                                                                                                          
                                                      </div>
                                                                <div className='modal fade mt-5' id="addPassengerModal" ref={editmodelOpen}>
                                                                                                                          <div className={`modal-dialog `}>
                                                                                                                            <div className="modal-content">
                                                                                                                              <div className='modal-header bg-danger' >
                                                                                                                                <h5 className=' modal-title text-white' id="addPassengerModalLabel">
                                                                                                                                   Edit Execrise
                                                                                                                                </h5>
                                                                                                                                <button type="button" class="btn-close" onClick={()=>{closeEditModal()}}></button>
                                                                                                                              </div>
                                                                                                                              <div className="modal-body">
                                                                                  
                                                                
                                                                                                                              <form onSubmit={Editprogress}>
  <div className="row p-2 ">
<div className="col">
<label>Weight</label>

<input
          type="text"
          placeholder="Weight"
          className="form-control"
          onChange={EditTinputHandle}
          value={editProgress.weight}
          name="weight"
         
        />

</div>
<div className="col">
<label>Chest</label>
<input
          type="text"
          placeholder="Chest"
          onChange={EditTinputHandle}
             className="form-control"
          name="chest"
          value={editProgress.chest}
        />
</div>
</div>
<div className="row p-2">
  <div className="col">
  <label>Waist</label>
  <input
          type="text"
          placeholder="Waist"
          value={editProgress.waist}
          onChange={EditTinputHandle}
          name="waist"
             className="form-control"
        />
     
       
 
  </div>
  <div className="col">
  <label>Hips</label>   
  <input
          type="text"
          placeholder="Hips"
          value={editProgress.hips}
             className="form-control"
          onChange={EditTinputHandle}
          name="hips"/>
  </div>
</div>
<div className="row p-2 ">
    <div className="col">
    <label>Arms</label>
        <input
          type="text"
          value={editProgress.arms}
          placeholder="Arms"
          onChange={EditTinputHandle}
          name="arms"
             className="form-control"
        />
        </div>
        <div className="col">
        <label>Legs</label>
        <input
          type="text"
          value={editProgress.legs}
          placeholder="Legs"
          onChange={EditTinputHandle}
          name="legs"
             className="form-control"
        /></div>
      </div>
      <div className="row p-2">
        <div className="col">
        <label>Run Time</label>
        <input
          type="text"
          value={editProgress.runTime}
          placeholder="Run Time (in minutes)"
          onChange={EditTinputHandle}
          name="runTime"
            className="form-control"
        />
      </div>
      <div className="col">
      <label>Squat Max </label>
        <input
           value={editProgress.squatMax}
          type="text"
          placeholder="Squat Max (kg)"
          onChange={EditTinputHandle}
          name="squatMax"
            className="form-control"
        />
        </div>
        </div>
       <div className="row p-2">
      
        <div className="col">
        <label>Bench Press </label>
        <input
           value={editProgress.benchPressMax}
          type="text"
          placeholder="Bench Press Max (kg)"
          onChange={EditTinputHandle}
          name="benchPressMax"
            className="form-control"
        />
        </div>
        <div className="col">
        <label>Deadlift </label>
        <input
           value={editProgress.deadliftMax}
          type="text"
          placeholder="Deadlift Max (kg)"
          onChange={EditTinputHandle}
          name="deadliftMax"
            className="form-control"
        /></div>
        </div>
       <div className="row p-2">
       <div className="col">
       <div class="form-floating">
       <textarea class="form-control" placeholder="Leave a note here" id="floatingTextarea2" name='notes' onChange={EditTinputHandle}    value={editProgress.notes} style={{"height": "100px"}}></textarea>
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
                                                                                                                        </UserDashboardLayout>
    </>
  )
}

export default Progress
