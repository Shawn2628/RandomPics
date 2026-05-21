/** @type {import('tailwindcss').Config} */
module.exports = {
    content: ["./src/*.{html,js}"],
    theme: {
        extend: {
            screens: {
                'xs': {'max': '639px'},
            },
        },
    },
    plugins: [],
    //...
    mode: 'jit',
    purge: 'false',
    //...
}