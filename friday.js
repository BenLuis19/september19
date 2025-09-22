const { createApp } = Vue;

const app = createApp({
    data() {
        return {
            name: '',
            email: '',
            address: '',

            name2: '',
            email2: '',
            address2: '',
        }
    },
    methods: {
        transferInfo() {
            this.name2 = this.name;
            this.email2 = this.email;
            this.address2 = this.address;
        }
    }
});

app.component('Heading', {
    props: ['name', 'email', 'address'],
    template: ` <div class="flex justify-center">
            <div class="bg-gray-600 p-10 w-100 mt-10 shadow-xl">
                <div class="flex justify-center">
                    <h1 class="text-white">Fill up form</h1>
                </div>
                <div>
                    <input v-model="$parent.name" type="text" name="newStudent" id="newStudent"
                        placeholder="Enter Your name" class="text-2xl mt-4 px-2 py-[2px] bg-green-100 w-80">
                </div>
                 <div>
                    <input v-model="$parent.email" type="text" name="newStudent" id="newStudent"
                        placeholder="Enter Your email" class="text-2xl mt-4 px-2  py-[2px] bg-green-100 w-80">
                </div>
                 <div>
                    <input v-model="$parent.address" type="text" name="newStudent" id="newStudent"
                        placeholder="Enter Your address" class="text-2xl mt-4 px-2  py-[2px] bg-green-100 w-80">
                </div>
                   </div>
        </div>` ,
});
app.component('second-form', {
    props: ['name2', 'email2', 'address2'],
    template: ` <div class="flex justify-center">
            <div class="bg-gray-600 p-10 w-80 mt-10">
                <div class="text-white">
                    <h1>name: <span>{{name2}}</span></h1>
                </div>
                 <div class="text-white mt-3">
                    <h1>email: <span>{{email2}}</span></h1>
                </div>
                 <div class="text-white mt-3">
                    <h1>address: <span>{{address2}}</span></h1>
                </div>
            </div>
        </div>`
});
app.mount('#app');

