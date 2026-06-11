
<template>
  <div class="col-md-4 mb-3">
    <div class="card w-100" @click="voirDetail">
      <div class="card-body">
        <h5 class="card-title">{{ props.name }}</h5>
        <p class="card-text">{{ props.description }}</p>
        <p class="card-text">{{ votes }} votes</p>
        <div class="d-flex justify-content-between align-items-center">
            <button class="btn btn-primary" @click.stop="incrementVotes">
            Voter
            </button>
            <button class="btn btn-secondary" @click.stop="voirDetail">
            Voir les détails
            </button>
        </div>
      </div>
    </div>
  </div>
</template>

<!-- <style scoped>
.card {
    width: 320px;
    padding: 20px;
    background: #ffffff;
    border-radius: 12px;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    font-family: Arial, sans-serif;
    margin: 20px;
}

.card-title {
    margin: 0 0 10px;
    font-size: 1.4rem;
    color: #333;
}

.card-description {
    margin-bottom: 20px;
    color: #666;
    line-height: 1.5;
}
.vote-info {
    margin-bottom: 15px;
}

.vote-count {
    display: inline-block;
    padding: 6px 12px;
    background-color: #f1f3f5;
    border-radius: 20px;
    font-weight: bold;
    color: #444;
}
.vote-btn {
    padding: 10px 20px;
    border: none;
    border-radius: 8px;
    background-color: #0d6efd;
    color: white;
    font-size: 1rem;
    cursor: pointer;
    transition: background-color 0.3s ease;
}

.vote-btn:hover {
    background-color: #0b5ed7;
}

</style> -->
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
const props = defineProps({
  id: Number,
  name: String,
  description: String,
  votes: Number
})

const router = useRouter()
console.log(router);


function voirDetail() {
  router.push(`/idee/${props.id}`)
}

const votes = ref(props.votes)


const incrementVotes = () => {
    votes.value++;
}


</script>