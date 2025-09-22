const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            student: ["Ben", "Bernabe", "Jim", "April", "Aivegen", "Crismer", "Rosemae"],
            selectedStudent: [],
            transferStudent: [],
            newStudent: '',
            message: 'This is my message',


        }
    },
});

app.component('Heading', {
    props:['message'],
    data() {
        return {
            student: ["Ben", "Bernabe", "Jim", "April", "Aivegen", "Crismer", "Rosemae"],
            selectedStudent: [],
            transferStudent: [],
            newStudent: '',

        }
    },
    template: ` <section class="flex justify-center gap-10">
            <div class="flex justify-center items-center h-screen">
                <div class="bg-linear-to-t from-sky-500 to-indigo-500 shadow-lg rounded-2xl p-6 w-100">
                    <h1 class="text-2xl font-bold text-green-700 mb-4 text-center">Students List</h1>
                    {{message}}
                    <div v-for="(student, index) in student" class="mt-3 flex gap-5">
                        <input v-model="selectedStudent" :value="student" type="checkbox">
                        {{index + 1}}. {{student}}
                    </div>
                    <input v-model="newStudent" type="text" name="newStudent" id="newStudent"
                        class="text-3xl rounded-lg  bg-green-100 w-45">
                    <button @click="addStudent" type="button"
                        class="border border-green-600 bg-green-400 ml-3 px-5 py-[2px] rounded-lg hover:text-green-700 transition duration-300 ease-in-out cursor-pointer mt-10">Add
                        Student
                    </button>
                    <div>

                        <button @click="clickToPrint"
                            class="border border-gray-400 px-4 py-[1px] rounded-lg bg-gray-400 mt-20 cursor-pointer">Add</button>
                    </div>
                </div>
            </div>

            <div class="flex justify-center ml-10 items-center h-screen">
                <div class="bg-white shadow-lg rounded-2xl p-6 w-100">
                    <p>{{transferStudent.toString()}}</p>


                </div>
            </div>
    </section>`,
    methods:{
                clickToPrint() {
                    this.transferStudent.push(this.selectedStudent);
                },

                addStudent() {
                    if (this.newStudent !== '') {
                        this.student.push(this.newStudent);
                        this.newStudent = '';
                    }
                }
            },


        })
        app.mount('#app')


