<template>
    <div>
        <h2>About</h2>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Laudantium facilis harum itaque commodi, eligendi
            temporibus obcaecati soluta sit velit exercitationem.</p>
        <p>Lorem, ipsum dolor sit amet consectetur adipisicing elit. Praesentium, ullam. Minus nobis quaerat sint
            dolorem error cupiditate iste tenetur! Fugit?</p>
    </div>
    <div>{{ data }}</div>
</template>

<script setup>
const { data } = await useFetch('/api/currency/GBP')
console.log(data)

</script>

<style scoped>
h2 {
    margin-bottom: 20px;
    font-size: 36px;
}

p {
    margin: 20px 0;
}
</style>