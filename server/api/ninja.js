export default defineEventHandler(async (event) => {
  //api call with private key
  const { data } = await $fetch(
    "https://api.currencyapi.com/v3/latest?apikey=cur_live_8v2By1gYkLnKnH9nnaseY1nN8sl2sYH8Q4CTbnZL",
  );
  return data;
});
