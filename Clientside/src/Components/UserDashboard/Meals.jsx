import React, { useEffect,useState,useRef } from 'react'

import style from '../../assets/css/dashboard.module.css'
import axios from 'axios';
import { toast } from 'react-toastify';
import UserDashboardLayout from './UserDashboardLayout';

const Meals = () => {
    const modalRef = useRef(null);
    var editmodelOpen=useRef(null);
    
 var openModal = () => {
    if (modalRef.current) {
      modalRef.current.classList.add('show');
      modalRef.current.style.display = 'block';
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
   
    }
  };
  var[editMeal,SetEditmeal]=useState({})
  var editModalOpen = (id) => {
    if (editmodelOpen.current) {
      editmodelOpen.current.classList.add('show');
      editmodelOpen.current.style.display = 'block';
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
    
       axios.get(`http://localhost:4000/findNutrition/${id}`).then((resp)=>{
        SetEditmeal(resp.data)
       
       })
    }
  };


  var closeModal = () => {
    if (modalRef.current) {
        modalRef.current.classList.remove('show');
        modalRef.current.style.display = 'none';
        document.body.classList.remove('modal-open');
        document.body.style.overflow = '';
    
        SetMeals({
          UserID:"",
          log_date:"",
          meal_type:"",
          food_item:"",
          quantity:"",
          calories:"",
          protein:"",
          crab:"",
          fats:"",
          day:"",
          status:""
      });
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
  var userLogin=JSON.parse(window.localStorage.getItem("userData"))?._id;
  // for add the meal/nutrition
   var [meals,SetMeals]=useState({
    UserID:"",
    log_date:"",
    meal_type:"",
    food_item:"",
    quantity:null,
    calories:null,
    protein:null,
    crab:null,
    fats:null,
    day:null,
    status:null
   })
   var [formError,setError]=useState({})
   var inputHandle=(e)=>{
    var { name, value } = e.target;
    var error = '';

   
    if (['quantity', 'calories', 'protein', 'crab', 'fats'].includes(name)) {
        if (value && isNaN(Number(value))) {
            error = `${name} must be a number`;
        } else if (value && Number(value) < 0) {
            error = `${name} cannot be negative`;
        }
    }  
    else if (name  === 'food_item') {
         if (!value) {
            error = 'Please enter the food item ';
        } 
        else {
          // Regular expression to allow only letters, numbers, and spaces
          const regex = /^[a-zA-Z0-9\s]*$/;
          if (!regex.test(value)) {
              error = 'Special characters are not allowed in the food item';
          }
    }
  }
    SetMeals({ ...meals, [name]: value });
    setError({ ...formError, [name]: error });
   }
   

   var add_Nutrition=(e)=>{
    e.preventDefault()
   

  
    meals.UserID=userLogin;
    axios.post('http://localhost:4000/addNutrition',meals).then(()=>{
       
     SetMeals({
      UserID:"",
       log_date:"",
                            meal_type:"",
                            food_item:"",
                            quantity:"",
                            calories:"",
                            protein:"",
                            crab:"",
                            fats:"",
                            day:"",
                            status:""
                        });
                        closeModal(); 
    toast.success("the meal is added successfully .", { position: "top-right", autoClose: 3000,theme: "dark", });
    fetchmeals()
                      
    })
  }
   
   
     // for fetch the meal/nutrition
   var [fetchNurtition,SetNurtition]=useState([])
   var fetchmeals=()=>{
axios.get(`http://localhost:4000/NutritionData/${userLogin}`).then((resp)=>{
console.log(resp.data)
SetNurtition(resp.data);
setCurrentPage(1)
})
   }

  //to delete the meal 
   var mealDelate=(id)=>{
    axios.delete(`http://localhost:4000/NutritionDel/${id}`).then(
      () => {
        toast.error(" The meal data is deleted succesfully.", {
            position: "top-right", autoClose: 3000 ,theme: "dark",});
      
       fetchmeals(); 
    })
   }  // for sort by type and days the meal/nutrition
   var sortBytype=(e)=>{
    if(e.target.value === ""){
        fetchmeals()
    }
   
    else{
      var selectedTyped = e.target.value;
        axios.get(`http://localhost:4000/NutritionData/${userLogin}/${selectedTyped}`).then((resp)=>{
            SetNurtition(resp.data)
          })
    }
   
  }
  var sortByDay=(e)=>{
    if(e.target.value === ""){
        fetchmeals()
    }
    else {
    var selectedDay = e.target.value;
        axios.get(`http://localhost:4000/NutritionDatabyDay/${userLogin}/${selectedDay}`).then((resp)=>{
            SetNurtition(resp.data)
          })
    }
    
   }

  // for update the status of meal/nutrition
var updateStatus = (id, status) => {
    axios.put(`http://localhost:4000/updateNutrition/${id}`, { status:status})
      .then(() => {
       toast.success(" update status is succesfully.", {
           position: "top-right", autoClose: 3000 ,theme: "dark",});
       fetchmeals();
      })
   
  };
    // for search the meal/nutrition by food item
    var  [query,Setquery]=useState("")
    var searchByFoodItem = async()=>{
      await axios.get(`http://localhost:4000/searchByitem/${userLogin}/search?q=${query}`).then((resp)=>{
        SetNurtition(resp.data);
      })
    }
    
 
    useEffect(() => {
      if (query.length === 0) {
        fetchmeals();
        return;
      }
      searchByFoodItem();
    }, [query]);
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(5);
    const paginate = (pageNumber) => setCurrentPage(pageNumber);
  
    const indexOfLastItem = currentPage * itemsPerPage;
    const indexOfFirstItem = indexOfLastItem - itemsPerPage;
    const currentItems = fetchNurtition.slice(indexOfFirstItem, indexOfLastItem);
  
    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(fetchNurtition.length / itemsPerPage); i++) {
      pageNumbers.push(i);
    }
   
   var edit_Nutrition=(e)=>{
    e.preventDefault()
    axios.put(`http://localhost:4000/NutritionUpdated/${editMeal._id}`,editMeal ).then(()=>fetchmeals(),  closeEditModal(),
    toast.success("The meal is updated successfully .", { position: "top-right", autoClose: 3000,theme: "dark", })
   
  );
   }
   var editInputHandle=(e)=>{
    SetEditmeal({...editMeal,[e.target.name]:e.target.value})
   }
   // for view the data 
   var viewmodel=useRef(null);
   var viewModalOpen=(id)=>{
    if (viewmodel.current) {
      viewmodel.current.classList.add('show');
      viewmodel.current.style.display = 'block';
      document.body.classList.add('modal-open');
      document.body.style.overflow = 'hidden';
      axios.get(`http://localhost:4000/findNutrition/${id}`).then((resp)=>{
        SetEditmeal(resp.data)
    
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
        <div className="container-fluid">
  <div className="row justify-content-center">
    <div className="col-lg-10 col-md-11">
      <div className='card shadow-sm mt-4 mb-4 '>
        <div className={`card-header text-white bg-danger ${style.cardheader}`}>
          <h4 className="mb-0">Meal Information</h4>
        </div>
        
        <div className={`card-body ${style.mycontainer}`}>
          <div className="row mb-3">
            <div className="col-md-6 mb-2">
              <select className="form-control" onChange={sortBytype}>
                <option value="">Select Meal Type</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
                <option value="preWorkout">Pre-Workout</option>
                <option value="postWorkout">Post-Workout</option>
              </select>
            </div>
            <div className="col-md-6 mb-2">
              <select className="form-control" onChange={sortByDay}>
                <option value="">Select Day</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>
          </div>

          <div className="input-group mb-3">
            <input
              type="text"
              className="form-control"
              placeholder="Search for Food Item..."
              value={query}
              onChange={(e) => Setquery(e.target.value)}
            />
            <div className="input-group-append">
              <button onClick={openModal} className={`${style.btn2} btn btn-danger`}>
                New
              </button>
            </div>
          </div>

          <div className="table-responsive">
            <table className="table table-striped">
              <thead className="thead-dark">
                <tr>
                  <th>Food Item</th>
                  <th>Day</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>
              <tbody>
                {fetchNurtition.length === 0 ? (
                  <tr className="text-center">
                    <td colSpan="4">No data available</td>
                  </tr>
                ) : (
                  currentItems.map((con, index) => (
                    <tr key={index}>
                      <td>{con.food_item}</td>
                      <td>{con.day}</td>
                      <td>
                        <select
                          className="form-control"
                          value={con.status}
                          onChange={(e) => updateStatus(con._id, e.target.value)}
                        >
                          <option value="">{con.status}</option>
                          <option value="Planned">Planned</option>
                          <option value="Consumed">Consumed</option>
                          <option value="Skipped">Skipped</option>
                          <option value="Healthy">Healthy</option>
                          <option value="Treat">Treat</option>
                        </select>
                      </td>
                      <td className="d-flex justify-content-center align-items-center">
                       <button className="btn btn-danger btn-sm mr-1 mx-1" onClick={() => mealDelate(con._id)}>
                             <i className="bx bx-trash"></i>
                                 </button>
                                 <button className="btn btn-primary btn-sm mr-1 mx-1" onClick={() => editModalOpen(con._id)}>
                                   <i className="bx bx-edit-alt"></i>
                                   </button>
                                    <button className="btn btn-secondary btn-sm mx-1" onClick={() => viewModalOpen(con._id)}>
                                    <i className="bx bx-info-circle"></i>
                                    </button>
                              </td></tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {fetchNurtition.length > 0 && (
            <nav className="mt-3">
              <ul className="pagination justify-content-center">
                <li className={`page-item ${currentPage === 1 ? 'disabled' : ''}`}>
                  <button onClick={() => paginate(currentPage - 1)} className="page-link">
                    Previous
                  </button>
                </li>
                {pageNumbers.map((number) => (
                  <li key={number} className={`page-item ${currentPage === number ? 'active' : ''}`}>
                    <button onClick={() => paginate(number)} className="page-link bg-danger border-0">
                      {number}
                    </button>
                  </li>
                ))}
                <li className={`page-item ${currentPage === pageNumbers.length ? 'disabled' : ''}`}>
                  <button onClick={() => paginate(currentPage + 1)} className="page-link ">
                    Next
                  </button>
                </li>
              </ul>
            </nav>
          )}
        </div>
      </div>
    </div>
  </div>
</div>

  {/* Add Meal Modal */}
<div className="modal fade mt-5" id="addPassengerModal mt-3" ref={modalRef}>
  <div className="modal-dialog modal-lg">
    <div className="modal-content bg-white shadow-lg border-0">

      {/* Modal Header */}
      <div className="modal-header bg-danger text-white">
        <h5 className="modal-title text-white" id="addPassengerModalLabel">Meal</h5>
        <button type="button" className="btn-close btn-close-white" onClick={() => closeModal()}></button>
      </div>

      {/* Modal Body */}
      <div className="modal-body">
        <form onSubmit={add_Nutrition}>
          <div className="row g-3">

            <div className="col-md-6">
              <label className="form-label">Food Item</label>
              <input type="text" className="form-control" name="food_item" value={meals.food_item} onChange={inputHandle} placeholder="Food Item" />
              {formError.food_item && <div className="text-danger">{formError.food_item}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Meal Type</label>
              <select className="form-select" name="meal_type" value={meals.meal_type} onChange={inputHandle}>
                <option value="">Select Meal Type</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
                <option value="preWorkout">Pre-Workout</option>
                <option value="postWorkout">Post-Workout</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Quantity</label>
              <input type="text" className="form-control" name="quantity" value={meals.quantity} onChange={inputHandle} placeholder="Quantity" />
              {formError.quantity && <div className="text-danger">{formError.quantity}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Calories</label>
              <input type="text" className="form-control" name="calories" value={meals.calories} onChange={inputHandle} placeholder="Calories" />
              {formError.calories && <div className="text-danger">{formError.calories}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Protein</label>
              <input type="text" className="form-control" name="protein" value={meals.protein} onChange={inputHandle} placeholder="Protein" />
              {formError.protein && <div className="text-danger">{formError.protein}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Carbs</label>
              <input type="text" className="form-control" name="crab" value={meals.crab} onChange={inputHandle} placeholder="Carbs" />
              {formError.crab && <div className="text-danger">{formError.crab}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Fats</label>
              <input type="text" className="form-control" name="fats" value={meals.fats} onChange={inputHandle} placeholder="Fats" />
              {formError.fats && <div className="text-danger">{formError.fats}</div>}
            </div>

            <div className="col-md-6">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={meals.status} onChange={inputHandle}>
                <option value="">Select Status</option>
                <option value="Planned">Planned</option>
                <option value="Consumed">Consumed</option>
                <option value="Skipped">Skipped</option>
                <option value="Healthy">Healthy</option>
                <option value="Treat">Treat</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Day</label>
              <select className="form-select" name="day" value={meals.day} onChange={inputHandle}>
                <option value="">Select Day</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>

            <div className="col-md-6">
              <label className="form-label">Date</label>
              <input type="date" className="form-control" name="log_date" value={meals.log_date} onChange={inputHandle} />
            </div>

          </div>

          {/* Modal Footer */}
          <div className="modal-footer mt-4">
            <button type="submit" className="btn btn-danger px-4">Save Changes</button>
            <button type="button" className="btn btn-outline-secondary" data-bs-dismiss="modal" onClick={() => closeModal()}>Close</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>

{/* Edit Model */}
<div className={`${style.model} modal fade mt-5`} id="addPassengerModal" ref={editmodelOpen}>
  <div className="modal-dialog">
    <div className="modal-content">
      <div className={`${style.customHeader} modal-header bg-danger `}>
        <h5 className={`${style.modaltitle} modal-title text-white`} id="addPassengerModalLabel">
          Edit Meal
        </h5>
        <button type="button" className="btn-close " onClick={() => { closeEditModal() }}></button>
      </div>
      <div className="modal-body">
        <form onSubmit={edit_Nutrition}>
          <div className="row p-2">
            <div className="col">
              <label htmlFor="food_item">Food Item</label>
              <input type="hidden" readOnly name='UserID' value={editMeal.UserID} />
              <input type="text" id="food_item" className="form-control" value={editMeal.food_item} name='food_item' aria-label="Food Item" onChange={editInputHandle} />
            </div>
            <div className="col">
              <label htmlFor="mealType">Meal Type</label>
              <select name="meal_type" value={editMeal.meal_type} onChange={editInputHandle} id="mealType" className="form-control">
                <option value="">Select Meal Type</option>
                <option value="breakfast">Breakfast</option>
                <option value="lunch">Lunch</option>
                <option value="dinner">Dinner</option>
                <option value="snack">Snack</option>
                <option value="preWorkout">Pre-Workout</option>
                <option value="postWorkout">Post-Workout</option>
              </select>
            </div>
          </div>

          <div className="row p-2">
            <div className="col">
              <label htmlFor="quantity">Quantity</label>
              <input type="text" id="quantity" value={editMeal.quantity} onChange={editInputHandle} className="form-control" placeholder="Quantity" name='quantity' aria-label="Quantity" />
            </div>
            <div className="col">
              <label htmlFor="calories">Calories</label>
              <input type="text" id="calories" className="form-control" onChange={editInputHandle} value={editMeal.calories} placeholder="Calories" name='calories' aria-label="Calories" />
            </div>
          </div>

          <div className="row p-2">
            <div className="col">
              <label htmlFor="protein">Protein</label>
              <input type="text" id="protein" className="form-control" onChange={editInputHandle} value={editMeal.protein} placeholder="Protein" name='protein' aria-label="Protein" />
            </div>
            <div className="col">
              <label htmlFor="carbs">Carbs</label>
              <input type="text" id="carbs" name='carbs' value={editMeal.carbs} className="form-control" onChange={editInputHandle} placeholder="Carbs" aria-label="Carbs" />
            </div>
          </div>

          <div className="row p-2">
            <div className="col">
              <label htmlFor="fats">Fats</label>
              <input type="text" id="fats" className="form-control" value={editMeal.fats} placeholder="Fats" name='fats' onChange={editInputHandle} aria-label="Fats" />
            </div>
            <div className="col">
              <label htmlFor="status">Status</label>
              <select name="status" onChange={editInputHandle} value={editMeal.status} id="mealStatus" className="form-control">
                <option value="Planned">Planned</option>
                <option value="Consumed">Consumed</option>
                <option value="Skipped">Skipped</option>
                <option value="Healthy">Healthy</option>
                <option value="Treat">Treat</option>
              </select>
            </div>
          </div>

          <div className="row p-2">
            <div className="col">
              <label htmlFor="dayOfWeek">Days</label>
              <select name="day" onChange={editInputHandle} value={editMeal.day} id="dayOfWeek" className="form-control">
                <option value="">Select the Day</option>
                <option value="Monday">Monday</option>
                <option value="Tuesday">Tuesday</option>
                <option value="Wednesday">Wednesday</option>
                <option value="Thursday">Thursday</option>
                <option value="Friday">Friday</option>
                <option value="Saturday">Saturday</option>
                <option value="Sunday">Sunday</option>
              </select>
            </div>
            <div className="col">
              <label htmlFor="log_date">Date</label>
              <input type="date" onChange={editInputHandle} value={editMeal.log_date} name='log_date' className="form-control" aria-label="Date" />
            </div>
          </div>

          <div className="modal-footer">
            <button type="submit" className="btn btn-danger">Save changes</button>
            <button type="button" className="btn btn-secondary" data-bs-dismiss="modal" onClick={() => { closeEditModal() }}>Close</button>
          </div>
        </form>
      </div>
    </div>
  </div>
</div>

  {/* View Model */}
  <div className={`${style.model} modal fade`} id="addPassengerModal" ref={viewmodel}>
  <div className="modal-dialog modal-lg modal-dialog-centered">
    <div className="modal-content shadow-lg rounded-4">
      
      {/* Modal Header */}
      <div className={`${style.customHeader} modal-header bg-danger text-white rounded-top-4`}>
        <h5 className={`${style.modaltitle} modal-title fw-bold text-white`} id="addPassengerModalLabel">
          🍽️ View Meal Data
        </h5>
        <button type="button" className="btn-close btn-close-white" onClick={closeviewModal}></button>
      </div>

      {/* Modal Body */}
      <div className="modal-body px-4 py-3">
        <div className="container">
          
          <div className="row mb-3">
            <div className="col-md-6">
              <p><strong>Food Item:</strong> {editMeal.food_item}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Food Type:</strong> {editMeal.meal_type}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <p><strong>Quantity:</strong> {editMeal.quantity}</p>
            </div>
            <div className="col-md-6">
              <p><strong>Carbs:</strong> {editMeal.crab} grams (g)</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <p><strong>Calories:</strong> {editMeal.calories} kcal</p>
            </div>
            <div className="col-md-6">
              <p><strong>Protein:</strong> {editMeal.protein} grams (g)</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <p><strong>Fats:</strong> {editMeal.fats} grams (g)</p>
            </div>
            <div className="col-md-6">
              <p><strong>Day:</strong> {editMeal.day}</p>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col-md-6">
              <p><strong>Status:</strong> {editMeal.status}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Modal Footer */}
      <div className="modal-footer bg-light rounded-bottom-4">
        <button type="button" className="btn btn-danger px-4" onClick={closeviewModal}>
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

export default Meals
