import React, { useState, useEffect } from 'react';
import { listEmployees, deleteEmployee } from '../../services/EmployeeService';
import { useNavigate } from 'react-router-dom';

const ListEmployeeComponents = () => {

    const [employees, setEmployees] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        getAllEmployees();
    }, [])

    function addNewEmployee() {
        navigate('/add-employee');
    }

    function updateEmployee(id) {
        navigate(`/update-employee/${id}`);
    }

    function getAllEmployees() {
        listEmployees().then((response) => {
            setEmployees(response.data);
        }).catch(error => {
            console.log(error);
        });
    }

    function removeEmployee(id) {
        deleteEmployee(id).then(() => {
            getAllEmployees();
        }).catch(error => {
            console.log(error);
        });
    }

    return (

    <div className='container'>  

        <h2 className='text-center'> List of Employee</h2>
        <button className='btn btn-primary mb-2' onClick={addNewEmployee}>
            Add Employee
        </button>
        <table className='table table-striped table-bordered'>
            <thead>
                <tr>
                    <th>Employee First Name</th>
                    <th>Employee Last Name</th>
                    <th>Employee Email Id</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                employees.map( employee => 
                    <tr key={employee.id}>
                        <td>{employee.firstName}</td>
                        <td>{employee.lastName}</td>
                        <td>{employee.emailId}</td>
                        <td>
                            <button className='btn btn-info' onClick={()=>updateEmployee(employee.id)}>Update</button>
                            <button className='btn btn-danger' onClick={() => removeEmployee(employee.id)}>Delete</button>
                        </td>
                    </tr>
                )
                }
            </tbody>
        </table>

        <h3>Total Employees: {employees.length}</h3>
     </div>

   )
 }
 
export default ListEmployeeComponents
