<script setup>
 const {status, data, error} = await apiFetch("https://api.disneyapi.dev/character");
</script>

<template>
  <pre>{{ status }}</pre>
  <pre>{{ data }}</pre>
  <pre>{{ error }}</pre>
</template>
