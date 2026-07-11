<template>
    <div>
        <header class="shadow-sm bg-white">
            <nav class="container mx-auto p-4 flex justify-between">
                <NuxtLink to="/" class="font-bold">Nuxt Store</NuxtLink>
                <ul class="flex gap-2">
                    <li>
                        <NuxtLink to="/">Home</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="/about">About</NuxtLink>
                    </li>
                    <li>
                        <NuxtLink to="/products" class="btn">Products</NuxtLink>
                    </li>
                </ul>
            </nav>
        </header>
    </div>

    <div class="container mx-auto p-4">
        <slot />
    </div>
</template>

<script>

</script>

<style scoped>
.router-link-active {
    color: #12b488
}
</style>