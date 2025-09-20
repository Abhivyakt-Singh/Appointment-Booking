<template>
  <div style="display: flex; align-items: center; column-gap: 2rem">
    <h4 class="qstn__text">Review Questions :</h4>
    <div class="toggle-box" style="display: flex; align-items: center; width: 70px">
      <v-switch v-model.number="isSwitchOn" @update:modelValue="toggleSwitch" :true-value="1" :false-value="0" inset
        color="#47c43c" class="custom-switch"></v-switch>
      <p :class="{ on: isSwitchOn == 1, off: isSwitchOn == 0 }">
        {{ isSwitchOn ? "On" : "Off" }}
      </p>
    </div>
  </div>
  <div v-if="isSwitchOn == 1">
    <div>
      <p class="reviewQstn_text">
        You can add more review questions of your own to gather specific
        feedback. However, please note that the default questions are predefined and cannot be edited or deleted.
      </p>
      <p class="defaultQstn-text">Default Questions :</p>
      <div class="reviewtext__">
        <p class="text__">Please let us know the area of improvment :</p>
      </div>
      <div class="review-box" style="" v-for="q of props.questions.filter(q => [1, 2, 3, 4].includes(q.id))">
        <div class="input-box">
          <div class="editText">
            <div class="reviewtext__">
              <li>{{ q.question }}</li>
            </div>
          </div>
        </div>
      </div>
      <p class="more_text">Add Custom Questions :</p>
      <div class="review-box" style="" v-for="q of props.questions.filter(q => ![1, 2, 3, 4].includes(q.id))">
        <div class="input-box">
          <div class="editText">
            <div class="reviewtext__">
              <li>{{ q.question }}</li>
            </div>
            <div class="bothBtns-">
              <div class="pencil" @click="enableEdit(q.id, q.question)" v-html="IPencil" />
              <div class="delete-btn-" @click="deletedQuestion(q.id); previewImage = ''" v-html="IDelete" />
            </div>
          </div>
          <div v-if="q.id == editId">
            <div class="input-container">
              <v-text-field class="details-input" density="comfortable" color="#002478" label="edit your question here"
                variant="outlined" v-model="editQuestion"></v-text-field>
              <div class="button__" @click="updateData">
                <p>Update</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div class="Inputs__" v-if="showInputBox">
        <div class="input-container">
          <v-text-field class="details-input" density="comfortable" color="#002478"
            label="Add your custom question here" variant="outlined" v-model="newQuestion" />
        </div>
        <div class="button__" @click="saveData">
          <p>Save</p>
        </div>
        <div class="button__" @click="toggleInputBox">
          <p>Close</p>
        </div>
      </div>
      <div class="custom-btn" @click="toggleInputBox">
        <div class="icon-circle">
          <v-icon icon="mdi-plus" color="#002478" class="custom-icon"></v-icon>
        </div>
        <p class="custom-btnText">Add Custom Question</p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { IPencil, IDelete } from "~/assets/svg/svgs";
import { useToasterStore } from "@/store/toaster";

const emit = defineEmits(['update:review-question', 'added'])
const props = defineProps({
  questions: { type: Object, required: true },
  review_questions: { type: String }
});

const { createQuestion, updateQuestion, deleteQuestion } = useFeedBackSettings();
const toasterStore = useToasterStore();

const isSwitchOn = ref(false);
const showInputBox = ref(false);
const newQuestion = ref('');
const editId = ref(null);
const editQuestion = ref(null);

const toggleInputBox = () => {
  showInputBox.value = !showInputBox.value;
};

const saveData = async () => {
  if (newQuestion.value != '') {
    const { status } = await createQuestion({
      question: newQuestion.value
    });
    if (status) {
      newQuestion.value = '';
      showInputBox.value = false;
      toasterStore.success({ text: "Question Added Successfully" });
      emit('added', null);
    } else {
      toasterStore.error({ text: "Something Went Wrong" });
    }
  }
};

const enableEdit = (id, question) => {
  editId.value = id;
  editQuestion.value = question;
}

const updateData = async () => {
  const { status } = await updateQuestion({
    question_id: editId.value,
    question: editQuestion.value
  });
  if (status) {
    editId.value = '';
    editQuestion.value = '';
    emit('added', null);
    toasterStore.success({ text: "Question Updated Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

const deletedQuestion = async (id) => {
  const { status } = await deleteQuestion({
    question_id: id
  });
  if (status) {
    emit('added', null);
    toasterStore.success({ text: "Question Deleted Successfully" });
  } else {
    toasterStore.error({ text: "Something Went Wrong" });
  }
}

function toggleSwitch() {
  emit('update:review-question', isSwitchOn.value);
}

onBeforeMount(async () => {
  isSwitchOn.value = props.review_questions;
});
</script>

<style scoped>
p {
  font-size: 1.2rem;
  font-weight: 500;
}

.on {
  color: #47c43c;
}

.off {
  color: #ff0000;
}

.switch {
  position: relative;
  display: inline-block;
  width: 50px;
  height: 24px;
}

:deep(.custom-switch .v-switch__thumb) {
  color: white !important;
}

.switch input {
  opacity: 0;
  width: 0;
  height: 0;
}

.slider {
  position: absolute;
  cursor: pointer;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-color: #566a7f;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

.slider:before {
  position: absolute;
  content: "";
  height: 18px;
  width: 18px;
  left: 2px;
  bottom: 3px;
  background-color: white;
  -webkit-transition: 0.4s;
  transition: 0.4s;
}

input:checked+.slider {
  background-color: #002478;
}

input:focus+.slider {
  box-shadow: 0 0 1px #d450bc;
}

input:checked+.slider:before {
  transform: translateX(19px);
}

.slider.round {
  border-radius: 34px;
  width: 42px;
  height: 24px;
}

.slider.round:before {
  border-radius: 50%;
}

.bothBtns- {
  display: flex;
  justify-content: flex-end;
  column-gap: 1rem;
}

.editText {
  display: flex;
  column-gap: 2rem;
  margin-top: 2rem;
}
</style>
<style scoped src="../../pages/setting/review/review.css" />