<template>
  <div class="modal-main">
    <div class="modal-btn">
      <a href="#">Take A Photo</a>
    </div>
    <div class="modal-btn choose-btn">
      <a href="#">Choose From Gallary</a>
    </div>
    <div class="modal-btn cancel-btn">
      <a href="#">Cancel</a>
    </div>
  </div>
</template>

<style scoped>
.modal-main {
  width: 23.438rem;
  background: #fff;
  border-top-left-radius: 1.563rem;
  border-top-right-radius: 1.563rem;
  padding: 2.125rem 0.5rem;
  -webkit-box-shadow: 0px 0px 13px 0px rgba(0, 0, 0, 0.43);
  -moz-box-shadow: 0px 0px 13px 0px rgba(0, 0, 0, 0.43);
  box-shadow: 0px 0px 13px 0px rgba(0, 0, 0, 0.43);
}
.modal-btn {
  background: #002478;
  text-align: center;
  border-radius: 0.5rem;
  padding-top: 0.75rem;
  padding-bottom: 0.75rem;
}
.modal-btn a {
  color: #fff;
  font-size: 1.125rem;
  font-weight: 500;
  font-family: "Roboto", sans-serif;
}
.choose-btn {
  margin-top: 1.25rem;
}
.cancel-btn {
  margin-top: 1.25rem;
  background: transparent;
  border: 0.063rem solid #002478;
}
.cancel-btn a {
  color: #002478 !important;
  font-size: 1.125rem !important;
  font-weight: 500 !important;
  font-family: "Roboto", sans-serif !important;
}
</style>
