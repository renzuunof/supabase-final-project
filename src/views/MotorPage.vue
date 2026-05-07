<script setup>
import { onMounted, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { supabase } from '@/utils/supabase'

//kunin ang ID sa URL
const router = useRouter()
const route = useRoute()
const id = route.params.id
const name = ref('')
const price = ref(0)

async function getProduct() {
  let { data: motors, error } = await supabase.from('motors').select('*').eq('id', id).single()

  name.value = motors.motor_name
  price.value = motors.motor_price
}

async function updateProduct() {
  const { error } = await supabase
    .from('motors')
    .update({ motor_name: name.value, motor_price: price.value })
    .eq('id', id)
    .select()

  router.push('/')
}

onMounted(() => {
  getProduct()
})
</script>
<template>
  <div class="page">
    <button class="back" @click="router.push('/')">← back to inventory</button>

    <p class="label-top">editing</p>
    <h1 class="title">Edit Motor</h1>
    <hr class="divider" />

    <div class="form">
      <div class="field-group">
        <label for="mname">Motorcycle Name</label>
        <input id="mname" v-model="name" class="field" placeholder="Motor name" />
      </div>

      <div class="field-group">
        <label for="mprice">Price</label>
        <input id="mprice" v-model="price" class="field" placeholder="Price" />
      </div>

      <div class="actions">
        <button @click="updateProduct" class="btn">Save</button>
        <button @click="router.push('/')" class="btn-cancel">Cancel</button>
      </div>
    </div>
  </div>
</template>

<style scoped>
@import url('https://fonts.googleapis.com/css2?family=Cormorant:wght@400;500&family=DM+Mono:wght@300;400&display=swap');

*,
*::before,
*::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

/* replace your <style scoped> with this */

.page {
  min-height: 100vh;
  background: #f7f6f3;
  color: #111;
  font-family: 'DM Mono', monospace;
  padding: 4rem 2rem;
  max-width: 560px;
  margin: 0 auto;
}

.back {
  background: none;
  border: none;
  font-family: 'DM Mono', monospace;
  font-size: 0.75rem;
  color: #999;
  cursor: pointer;
  padding: 0;
  margin-bottom: 2rem;
  letter-spacing: 0.04em;
}
.back:hover {
  color: #111;
}

.label-top {
  font-size: 0.65rem;
  letter-spacing: 0.15em;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 0.35rem;
}

.title {
  font-family: 'Cormorant', serif;
  font-size: 2.6rem;
  font-weight: 400;
  line-height: 1;
  margin-bottom: 1.5rem;
}

.divider {
  border: none;
  border-top: 1px solid #d4d0c8;
  margin-bottom: 2rem;
}

.form {
  display: flex;
  flex-direction: column;
}

.field-group {
  display: flex;
  flex-direction: column;
  margin-bottom: 1.5rem;
}

label {
  font-size: 0.62rem;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: #999;
  margin-bottom: 0.4rem;
}

.field {
  background: transparent;
  border: none;
  border-bottom: 1px solid #c8c4bb;
  padding: 0.4rem 0;
  font-family: 'DM Mono', monospace;
  font-size: 0.85rem;
  color: #111;
  outline: none;
}
.field:focus {
  border-bottom-color: #111;
}

.actions {
  display: flex;
  gap: 0.75rem;
  align-items: center;
  margin-top: 0.5rem;
}

.btn {
  background: #111;
  color: #f7f6f3;
  border: none;
  padding: 0.45rem 1.4rem;
  font-family: 'DM Mono', monospace;
  font-size: 0.75rem;
  letter-spacing: 0.05em;
  cursor: pointer;
}
.btn:hover {
  opacity: 0.75;
}

.btn-cancel {
  background: transparent;
  color: #666;
  border: 1px solid #c8c4bb;
  padding: 0.45rem 1.1rem;
  font-family: 'DM Mono', monospace;
  font-size: 0.75rem;
  cursor: pointer;
}
.btn-cancel:hover {
  color: #111;
  border-color: #111;
}
</style>
