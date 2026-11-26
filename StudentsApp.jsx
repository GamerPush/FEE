import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useStudentStore } from "./useStudentStore";

export default function StudentsApp() {
    const navigate = useNavigate();
    const { students, loading, error, getRecords, deleteRecord } = useStudentStore();

    useEffect(() => {
        getRecords();
    }, [getRecords]);

    function logout() {
        navigate("/logout");
    }

    function addRecord() {
        navigate("/add");
    }

    function updateRecord(id) {
        navigate(`/update/${id}`);
    }

    return (
        <div className="hf bg20">
            <nav className="bg50 fxc jsb p3">
                <div>LOGO</div>
                <button onClick={logout}>Logout</button>
            </nav>

            <div className="p2" style={{ width: "600px" }}>
                <div className="mt2 p2 bg70" style={{ width: "650px" }}>
                    <div className="fxc jsb">
                        <h3>Student Examination Results</h3>

                        <button
                            onClick={addRecord}
                            className="bg50 mb1"
                        >
                            Add Student
                        </button>
                    </div>

                    <div
                        className="fx p1 b1 br2 bg72"
                        style={{
                            textAlign: "left",
                            color: "skyblue"
                        }}
                    >
                        <span>Section</span>
                        <span>ID</span>
                        <span className="sp15">Name</span>
                        <span>Marks</span>
                        <span>Actions</span>
                    </div>

                    {loading && <p className="mt1">Loading records from Supabase...</p>}
                    {!loading && error && <p className="mt1">{error}</p>}
                    {!loading && !error && students.length === 0 && (
                        <p className="mt1">No student records found in Supabase.</p>
                    )}

                    {students.map((student) => (
                        <div
                            key={student.id}
                            className="fx p1 bg71 mt1"
                            style={{
                                textAlign: "center",
                                alignItems: "center"
                            }}
                        >
                            <span>{student.section}</span>
                            <span>{student.roll_number}</span>
                            <span className="sp15">{student.name}</span>
                            <span>{student.marks}</span>
                            <span>
                                <button
                                    onClick={() => updateRecord(student.id)}
                                    className="bg50 btn1"
                                >
                                    Edit
                                </button>
                                <button
                                  onClick={()=>deleteRecord(student.id)}
                                  className="bg31 btn1 ml2"
                                >
                                    Delete
                                </button>
                            </span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}