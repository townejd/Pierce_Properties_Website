import evanston_35 from './exterior_pics/35_Evanston.png'
import evanston_31 from './exterior_pics/31_Evanston.png'
import evanston_27 from './exterior_pics/27_Evanston.png'
import evanston_23 from './exterior_pics/23_Evanston.png'
import evanston_108 from './exterior_pics/108_Evanston.png'
import lowes_447 from './exterior_pics/447_Lowes.png'
import evanston_7 from './exterior_pics/7_Evanston.png'

const interiorImages = import.meta.glob('./interior_pics/*/*.{jpg,jpeg,png}', { eager: true, import: 'default' });

const getGallery = (folderName => {
    console.log('interiorImages', interiorImages)
    return Object.entries(interiorImages)
    .filter(([path]) => path.includes(`/interior_pics/${folderName}/`))
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([_, mod]) => mod)
})

export const propertiesData = [
    {
        address: "35 Evanston Ave",
        bedrooms: 3,
        bathrooms: 1.5,
        people: 5,
        image: evanston_35,
        gallery: []
    },
    {
        address: "31 Evanston Ave",
        bedrooms: 4,
        bathrooms: 2,
        people: 6,
        image: evanston_31,
        gallery: []
    },
    {
        address: "27 Evanston Ave",
        bedrooms: 4,
        bathrooms: 2.5,
        people: 6,
        image: evanston_27,
        gallery: getGallery('27')
    },
    {
        address: "23 Evanston Ave",
        bedrooms: 3,
        bathrooms: 1.5,
        people: 5,
        image: evanston_23,
        gallery: []
    },
    {
        address: "108 Evanston Ave",
        bedrooms: 4,
        bathrooms: 2,
        people: 6,
        image: evanston_108,
        gallery: []
    },
    {
        address: "447 Lowes St",
        bedrooms: "3+",
        bathrooms: 2,
        people: 5,
        image: lowes_447,
        gallery: []
    },
    {
        address: "7 Evanston Ave",
        bedrooms: 3,
        bathrooms: 1.5,
        people: 5,
        image: evanston_7,
        gallery: []
    }
]