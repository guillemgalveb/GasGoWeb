import { entryCamera, fuelBays, fuelX, paymentColumn, serviceBay } from './layout.js';

export const services = [
  {
    name: 'Identificación inteligente',
    points: [
      'Al llegar, las cámaras leen la matrícula e identifican el modelo y el color del vehículo.',
      'El servidor de Gas&Go recibe esos datos y comprueba si el conductor usa la aplicación.',
      'Si ya es usuario de Gas&Go, el proceso continúa con el siguiente paso.',
    ],
    discover: true,
    anchor: [fuelX(entryCamera.position.x), entryCamera.position.y + .15, entryCamera.position.z + .35],
    target: [fuelX(entryCamera.position.x), entryCamera.position.y, entryCamera.position.z],
    angle: [-4.4, -1.6, 8.4],
    poster: [.155, .433266],
  },
  {
    name: 'Detección del surtidor',
    points: [
      'Al estacionar frente a un surtidor, active el Bluetooth del móvil.',
      'Gas&Go identifica en qué surtidor se ha estacionado.',
      'Si la detección se completa correctamente, el proceso continúa.',
    ],
    anchor: [fuelX(fuelBays.left.x), 3.02, fuelBays.left.z + .38],
    target: [fuelX(fuelBays.left.x), 1.55, fuelBays.left.z + .17],
    angle: [3, 2.4, 9],
    poster: [.294064, .495226],
  },
  {
    name: 'Repostaje inteligente',
    points: [
      'Tras detectar el surtidor, la aplicación realiza un precargo de 150 € en la tarjeta vinculada.',
      'Si no hay ningún error, el surtidor se desbloquea y ya puede repostar.',
    ],
    anchor: [fuelX(fuelBays.right.x), 3.02, fuelBays.right.z + .38],
    target: [fuelX(fuelBays.right.x), 1.55, fuelBays.right.z + .17],
    angle: [1.5, 2.2, 9],
    poster: [.455002, .506750],
  },
  {
    name: 'Pago automático',
    points: [
      'Al finalizar, el precargo de 150 € se ajusta al importe del repostaje.',
      'Ya puede continuar el viaje sin llevar tarjetas, sin complicaciones y sin perder más tiempo.',
    ],
    anchor: [paymentColumn.x, 3.37, paymentColumn.z + .55],
    target: [paymentColumn.x, 2.28, paymentColumn.z + .3],
    angle: [3.25, 1.2, 8],
    poster: [.483510, .504597],
  },
  {
    name: 'Recarga eléctrica',
    points: [
      'Gas&Go también está disponible en puntos de recarga autorizados.',
      'El proceso es el mismo que para un vehículo con motor de combustión.',
    ],
    anchor: [13.9, 3.1, 1.75],
    target: [13.1, 1.55, 1.6],
    angle: [4.7, 2.6, 8.4],
    poster: [.833509, .532875],
  },
  {
    name: 'Servicios complementarios - Take&Go',
    brand: 'takego',
    points: [
      'Take&Go es un servicio complementario de Gas&Go.',
      'Si usa Take&Go, puede automatizar sus compras en el supermercado o el restaurante de la estación.',
    ],
    complementary: true,
    anchor: [3.65, 5.2, -5.6],
    target: [.5, 2.2, -5.95],
    angle: [1.4, 2.6, 10],
    poster: [.631292, .429572],
  },
  {
    name: 'Servicios complementarios - Service&Go',
    brand: 'servicego',
    points: [
      'Service&Go es un servicio complementario de Gas&Go.',
      'Si usa Service&Go, puede acceder a servicios de la estación, como el inflado de neumáticos, sin llevar monedas.',
    ],
    complementary: true,
    anchor: [serviceBay.x, 5.55, serviceBay.z + 1.5],
    target: [serviceBay.x, 1.4, serviceBay.z + .35],
    angle: [-7.5, 1.15, 3.5],
    poster: [.781593, .422499],
  },
];
