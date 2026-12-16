function BusinessNameGenerator() {

    const adjectives = "Crazy,Happy,Blue,Green,Red,Fast,Smart,Brave,Shiny,Sparkling".split(",");
    const shop_name = "Shop,Store,Boutique,Market,Emporium,Outlet,Depot,Warehouse".split(",");
    const Another_words = "World,Planet,Universe,Galaxy,Kingdom,Realm,Domain,Land".split(",");  
    for (let i = 0; i < 10; i++) {
        const random_adjective = adjectives[Math.floor(Math.random() * adjectives.length)];
        const random_shop_name = shop_name[Math.floor(Math.random() * shop_name.length)];
        const random_another_word = Another_words[Math.floor(Math.random() * Another_words.length)];
        console.log(`${random_adjective} ${random_shop_name} of ${random_another_word}`);
    }
}
BusinessNameGenerator();