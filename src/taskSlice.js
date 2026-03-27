import {createSlice} from '@reduxjs/toolkit';

const taskSlice = createSlice({
    name: "tasks",
    initialState: {
        tasks: [
            {
                date: "27/07/2026",
                tasks: [
                    {
                        id: 1,
                        title: "Task 1",
                        description: "Description for Task 1",
                        status: "Completed"
                    },
                    {
                        id: 2,
                        title: "Task 2",
                        description: "Description for Task 2",
                        status: "Pending"
                    },
                    {
                        id: 3,
                        title: "Task 3",
                        description: "Description for Task 3",
                        status: "In Progress"
                    }

                ]
            },
            {
                date: "28/07/2026",
                tasks: [
                    {
                        id: 4,
                        title: "Task 4",
                        description: "Description for Task 4",
                        status: "Completed"
                    },
                    {
                        id: 5,
                        title: "Task 5",
                        description: "Description for Task 5",
                        status: "Pending"
                    },
                    {
                        id: 6,
                        title: "Task 6",
                        description: "Description for Task 6",
                        status: "In Progress"
                    }

                ]
            }
        ]
    },
    reducers: {}
})

export default taskSlice.reducer;   