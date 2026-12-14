import React from 'react'
import { useState, useEffect } from 'react';
import { Accordion, Card, Button, Form, Table, Row, Col, Badge, Alert } from 'react-bootstrap';
import { Link, useSearchParams } from 'react-router-dom';
import { getDepartment, getEmployee, getWorkons, getProjects } from '../config/api';
function List() {


      const [department, setDepartment] = useState([]);
      const [employee, setEmployee] = useState([]);
      const [projects, setProjects] = useState([]);
      const [workons, setWorkons] = useState([]);
      const [box, setBox] = useState([]);
      const [search, setSearch] = useState('');

      const loadData = async () => {
            const res1 = await getDepartment();
            setDepartment(res1.data);
            const res2 = await getEmployee();
            setEmployee(res2.data);
            const res3 = await getProjects();
            setProjects(res3.data);
            const res4 = await getWorkons();
            setWorkons(res4.data);
      }
      useEffect(() => {
            loadData();
      }, []);

      const handleCheckboxChange = (depId) => {
            const idStr = String(depId);
            setBox((prev) =>
                  prev.includes(idStr)
                        ? prev.filter((item) => item !== idStr)
                        : [...prev, idStr]
            );
      };

      const listProductFinal = employee.filter((e) => {
            // tim bang ten
            const searchTerm = search.trim().toLowerCase();
            const fullName = `${e.empName?.lastName || ''} ${e.empName?.firstName || ''}`.toLowerCase();
            const reverseName = `${e.empName?.firstName || ''} ${e.empName?.lastName || ''}`.toLowerCase();
            const check1 =
                  searchTerm === '' ||
                  fullName.includes(searchTerm) ||
                  reverseName.includes(searchTerm);

            // tim bang check box
            const check2 = box.length === 0 || box.includes(String(e.depId));

            return check1 && check2;
      }).sort((a, b) => Number(b.empSalary) - Number(a.empSalary));
      const getMana = (id) => {
            const temp = employee.find((e) => String(e.id) === String(id))
            if (!temp) return '';
            return `${temp.empName.lastName} ${temp.empName.firstName}`
      }

      const getDep = (id) => (department.find((d) => String(d.id) === String(id))?.depName || '')

      const getEmployeeProjects = (empId) => {
            return workons
                  .filter((w) => String(w.empId) === String(empId))
                  .map((w) => {
                        const pro = projects.find((p) => String(p.id) === String(w.proId));
                        return {
                              id: w.id,
                              proName: pro?.proName || '',
                              workHours: w.workHours,
                        };
                  });
      };

      return (
            <div className='ms-3 me-3 mt-3'

            >
                  <div className='d-flex justify-content-between align-items-center'
                        style={{ backgroundColor: '#896969' }}
                  >
                        <div className='ms-3'>
                              <h3>Empoyee system</h3>
                        </div>
                        <div className='d-flex'>
                              <div className='mt-2'>
                                    <p>Home Directory</p>
                              </div>
                              <div className='ms-3 me-3 mt-1' >
                                    <Button variant="primary" className="w-100">+ Create Employee</Button>
                              </div>
                        </div>
                  </div>

                  <div>
                        <Row className="mb-3 ms-3 me-3">
                              <Col md={3} >
                                    <div className='mt-4'
                                          style={{ backgroundColor: '#896969' }}>
                                          <h4> Department Filter</h4>
                                    </div>
                                    <Form>
                                          {department.map((de) => (
                                                <Form.Check
                                                      key={de.id}
                                                      type="checkbox"
                                                      name="dep"
                                                      label={de.depName}
                                                      value={de.id}
                                                      checked={box.includes(String(de.id))}
                                                      onChange={(e) =>
                                                            handleCheckboxChange(e.target.value)
                                                      }
                                                />
                                          ))}
                                    </Form>
                              </Col>
                              <Col md={9}>
                                    <div className='me-3'>
                                          <h2>
                                                Employee directory
                                          </h2>
                                          <Form.Control
                                                placeholder="Search by employee mane"
                                                value={search}
                                                onChange={(e) => setSearch(e.target.value)}
                                                style={{ maxWidth: '600px' }}
                                          />
                                          <Table striped bordered hover responsive variant="light">
                                                <thead className="table-white mt-3">
                                                      <tr>
                                                            <th>ID</th>
                                                            <th>Full Name</th>
                                                            <th>Salary</th>
                                                            <th>Depmartment</th>
                                                            <th>Dependent</th>
                                                            <th>Practive project (Total Hours)</th>
                                                            <th>Action</th>

                                                      </tr>
                                                </thead>

                                                <tbody>
                                                      {listProductFinal.map((i, index) => (
                                                            <tr key={i.id}>
                                                                  <td>{i.id}</td>
                                                                  <td>{getMana(i.id)}</td>
                                                                  <td>{i.empSalary} VNĐ</td>
                                                                  <td>{getDep(i.depId)}</td>
                                                                  <td>
                                                                        <Badge>
                                                                              {i.dependents.length}
                                                                        </Badge>
                                                                  </td>
                                                                  <td>
                                                                        {getEmployeeProjects(i.id).map((p) => (
                                                                              <div key={p.id}>
                                                                                    {p.proName} ({p.workHours} hours)
                                                                              </div>
                                                                        ))}
                                                                  </td>
                                                                  <td>
                                                                        <Link to={`/employee/detail/${i.id}`}>
                                                                              <Button
                                                                                    className=" d-flex justify-content-center w-100 fw-semibold border-0"
                                                                                    style={{
                                                                                          backgroundColor: '#2563eb',
                                                                                          borderRadius: '8px',
                                                                                          padding: '8px 16px',
                                                                                          fontSize: '0.9rem',
                                                                                    }}
                                                                              >
                                                                                    Detail
                                                                              </Button>
                                                                        </Link>
                                                                  </td>
                                                            </tr>
                                                      ))}
                                                </tbody>
                                          </Table>
                                    </div>
                              </Col>
                        </Row>
                  </div>

            </div>
      )
}

export default List