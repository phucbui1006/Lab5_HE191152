import React, { useEffect, useState } from 'react';
import { Button, Container, Table } from 'react-bootstrap';
import { Link, useParams } from 'react-router-dom';
import { getDepartment, getEmployee, getProjects, getWorkons } from '../config/api';

function Detail() {
      const { id } = useParams();
      const [employees, setEmployees] = useState([]);
      const [departments, setDepartments] = useState([]);
      const [projects, setProjects] = useState([]);
      const [workons, setWorkons] = useState([]);

      useEffect(() => {
            const loadData = async () => {
                  const [empRes, depRes, proRes, workRes] = await Promise.all([
                        getEmployee(),
                        getDepartment(),
                        getProjects(),
                        getWorkons(),
                  ]);
                  setEmployees(empRes.data);
                  setDepartments(depRes.data);
                  setProjects(proRes.data);
                  setWorkons(workRes.data);
            };
            loadData();
      }, []);

      const employee = employees.find((e) => String(e.id) === String(id));

      if (!employee) {
            return (
                  <Container className="mt-4">
                        <p>Đang tải...</p>
                        <Link to="/">
                              <Button variant="secondary">Quay lại danh sách</Button>
                        </Link>
                  </Container>
            );
      }

      const department = departments.find(
            (d) => String(d.id) === String(employee.depId)
      );
      const fullName = `${employee.empName?.lastName || ''} ${employee.empName?.firstName || ''}`.trim();
      const employeeProjects = workons
            .filter((w) => String(w.empId) === String(employee.id))
            .map((w) => projects.find((p) => String(p.id) === String(w.proId)))
            .filter(Boolean);

      return (
            <Container className="mt-4">
                  <h3>Chi tiết nhân viên: {fullName}</h3>

                  <div>
                        <p>Mã nhân viên: {employee.id}</p>
                        <p>Giới tính: {employee.empGender}</p>
                        <p>Ngày sinh: {employee.empBirthdate}</p>
                        <p>Lương: {employee.empSalary}</p>
                        <p>Phòng ban: {department?.depName || ''}</p>
                        <p>Mã người giám sát: {employee.supervisorId ?? 'Không có'}</p>
                  </div>

                  <h5>Người phụ thuộc</h5>
                  <Table striped bordered hover>
                        <thead>
                              <tr>
                                    <th>Họ và tên</th>
                                    <th>Ngày sinh</th>
                                    <th>quan hệ</th>
                              </tr>
                        </thead>
                        <tbody>
                              {employee.dependents && employee.dependents.length > 0 ? (
                                    employee.dependents.map((dep, index) => (
                                          <tr key={index}>
                                                <td>{dep.fullName}</td>
                                                <td>{dep.birthDate}</td>
                                                <td>{dep.relationship}</td>
                                          </tr>
                                    ))
                              ) : (
                                    <tr>
                                          <td colSpan={3} className="text-center">
                                                Không có người phụ thuộc
                                          </td>
                                    </tr>
                              )}
                        </tbody>
                  </Table>

                  <h5>Dự án đang tham gia</h5>
                  <div className="mb-3">
                        {employeeProjects.length > 0 ? (
                              employeeProjects.map((pro) => (
                                    <p key={pro.id} className="mb-1">
                                          {pro.proName}
                                    </p>
                              ))
                        ) : (
                              <p className="mb-1">Không có dự án</p>
                        )}
                  </div>

                  <Link to="/">
                        <Button>Quay lại danh sách</Button>
                  </Link>
            </Container>
      );
}

export default Detail;
