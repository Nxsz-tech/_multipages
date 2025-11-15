import { useEffect, useRef, useState } from "react";
import { fetchTodos } from "../data/todos";
import { Form, Table, Badge, Button, Modal } from "react-bootstrap";
const Todos = () => {

    const [TodosRaw, setTodosRaw] = useState([])
    const [todos, setTodos] = useState([])
    const [onlyWaiting, setOnlyWaiting] = useState(false)
    const [itemPerPage, setItemsPerPage] = useState(10)
    const [numPages, setNumPages] = useState(3)
    const [curPage, setCurPage] = useState(1)

    const newIdRef = useRef()
    const newTitleRef = useRef()



    //load
    useEffect(() => {
        setTodosRaw(fetchTodos())
    }, [])

    useEffect(() => {
        // bypass filter
        if (onlyWaiting) {
            setTodos(TodosRaw.filter((todo) => {
                return !todo.completed
            }))
        } else {
            setTodos(TodosRaw)
        }
    }, [TodosRaw, onlyWaiting])


    useEffect(() => {
        setNumPages(Math.ceil(todos.length / itemPerPage))
    }, [todos, itemPerPage])



    useEffect(() => {
        if (numPages <= 0) setCurPage(0);
        else if (curPage > numPages) setCurPage(numPages);
        else if (curPage === 0) setCurPage(1);
    }, [numPages])

    const waitingClicked = (id) => {                                                     // ++

        const foundTodo = TodosRaw.find((todo) => {
            return todo.id === id
        })

        foundTodo.completed = true

        setTodosRaw([...TodosRaw])

    }                                                                       // ++


    const saveClicked = (id, title) => {                                            //+
        if (title.trim() !== "") {
            //save
            setTodosRaw([...TodosRaw, {
                userId: 1,
                id,
                title,
                completed: false,
            }])
        }

        newIdRef.current.value = ""
        newTitleRef.current.value = ""
        handleClose()
    }                                                                                   // +

    const deleteClicked = (id) => { //+
        setTodosRaw(TodosRaw.filter((todo) => todo.id !== id))
    } // +
    // modal state and handles ++ 
    const [show, setShow] = useState(false);

    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);

    return (
        <>
            {/* moal start  ++*/}
            <Modal show={show} onHide={handleClose}>
                <Modal.Header closeButton>
                    <Modal.Title>Add todo</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>ID</Form.Label>
                            <Form.Control
                                value={TodosRaw.reduce((prev, todo) => {
                                    return todo.id > prev ? todo.id : prev
                                }, -1) + 1}
                                disabled={true}
                                ref={newIdRef}

                            />
                        </Form.Group>
                        {/* put onClick on Complete 137-150  */}

                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label>Title</Form.Label>
                            <Form.Control
                                placeholder="Add new todo"
                                autoFocus
                                ref={newTitleRef}
                            />
                        </Form.Group>


                    </Form>
                </Modal.Body>

                <Modal.Footer>
                    <Button variant="secondary" onClick={handleClose}>
                        Cancle
                    </Button>

                    {/* put Number ในบรรทัด 123 */}

                    <Button variant="primary" onClick={() => saveClicked(Number(newIdRef.current.value), newTitleRef.current.value)}>
                        Save
                    </Button>
                </Modal.Footer>

            </Modal>

            {/* modal end ++ */}
            {/* filter */}
            <Form>
                <div className="d-flex justify-content-between
                align-items-center">
                    <div className="d-flex align-items-center">
                        <Form.Check // prettier-ignore
                            type="switch"
                            id="custom-switch"
                            // label="Show only waiting"
                            onChange={(e) => setOnlyWaiting(e.target.checked)}
                        />
                        Show only&nbsp;<Button variant="warning" >Waiting&nbsp;<i class="bi bi-clock"></i></Button>
                    </div>
                    <Form.Select aria-label="Default select example"
                        className="w-25" value={itemPerPage} onChange={(e) => setItemsPerPage(e.target.value)}>
                        <option value={5}>5 items per page</option>
                        <option value={10}>10 items per page</option>
                        <option value={50}>50 items per page</option>
                        <option value={100}>100 items per page</option>
                    </Form.Select>
                </div>
            </Form>
            {/* table */}
            <div>
                <Table striped bordered hover>
                    <thead className="table-dark">
                        <tr>
                            <th className="text-center" style={{ width: '3rem' }}>ID</th>
                            <th className="text-center">Title</th>
                            <th className="text-end" style={{ width: '12rem' }}>
                                Completed&nbsp;
                                <Button onClick={() => handleShow()}>
                                    <i className="bi bi-plus"></i>
                                </Button>
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        {                                                                                                           // +
                            todos.filter((todo, index) => {
                                return index >= (curPage - 1) * itemPerPage
                                    &&
                                    index <= curPage * itemPerPage - 1
                            })                                                                                                      //+


                                .map((todo) => {
                                    return (
                                        <tr>
                                            <td className="text-center">
                                                <h5><Badge bg="secondary">{todo.id}</Badge></h5>
                                            </td>
                                            <td>{todo.title}</td>
                                            <td className="text-end">
                                                {todo.completed ? (
                                                    <Badge bg="success" className="fs-6">done</Badge>

                                                ) : (
                                                    <Button variant="warning" onClick={() => { waitingClicked(todo.id) }} >
                                                        Waiting&nbsp;<i class="bi bi-clock"></i>
                                                    </Button>                                                                                                   // ++
                                                )}
                                                &nbsp;
                                                <Button variant="danger" onClick={() => { deleteClicked(todo.id) }}>
                                                    <i class="bi bi-trash"></i>
                                                </Button>
                                            </td>
                                        </tr>
                                    )
                                })}

                    </tbody>
                </Table>
            </div>
            {/* page control */}
            <div className="text-center">
                <Button variant="outline-primary" onClick={() => setCurPage(1)} disabled={curPage === 1}>First</Button>&nbsp;
                <Button variant="outline-primary" onClick={() =>
                    curPage > 1 && setCurPage((p) => p - 1)}
                    disabled={curPage === 1
                    }>
                    Previous</Button>&nbsp;
                <span>{curPage}&nbsp; /&nbsp; {numPages}</span>&nbsp;
                <Button variant="outline-primary" onClick={() =>
                    curPage < numPages && setCurPage((p) => p + 1)}
                    disabled={curPage === numPages}
                >
                    Next
                </Button>&nbsp;
                <Button variant="outline-primary" onClick={() => setCurPage(numPages)}
                    disabled={curPage === numPages}
                >
                    Last
                </Button>_
            </div>
        </>
    );
}

export default Todos;