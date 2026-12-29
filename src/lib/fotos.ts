import type { StaticImageData } from "next/image";
import anaquelMarimba from "@/img/anaquel-marimba-1.jpg";
import asadorIndustrial from "@/img/asador-industrial-1.jpg";
import bancoCocina from "@/img/banco-cocina-1.jpg";
import buffetCaliente from "@/img/buffet-caliente-1.jpg";
import buffetFrio from "@/img/buffet-frio-1.jpg";
import camaraRefrigerada from "@/img/camara-refrigerada-1.jpg";
import campana from "@/img/campana-1.jpg";
import cancelesBano from "@/img/canceles-bano-1.jpg";
import carroServicio from "@/img/carro-servicio-1.jpg";
import cestoBasura from "@/img/cesto-basura-1.jpg";
import congeladorVertical from "@/img/congelador-vertical-1.jpg";
import estantePared from "@/img/estante-pared-1.jpg";
import estanteria from "@/img/estanteria-1.jpg";
import estufa from "@/img/estufa-1.jpg";
import forroParedes from "@/img/forro-paredes-1.jpg";
import fregadero from "@/img/fregadero-1.jpg";
import freidoraIndustrial from "@/img/freidora-industrial-1.jpg";
import gabineteMedico from "@/img/gabinete-medico-1.jpg";
import ganchosRieles from "@/img/ganchos-rieles-1.jpg";
import hornoConveccion from "@/img/horno-conveccion-1.jpg";
import lavamanosQuirurgico from "@/img/lavamanos-quirurgico-1.jpg";
import mesaDeshuesado from "@/img/mesa-deshuesado-1.jpg";
import mesaFria from "@/img/mesa-fria-1.jpg";
import mesaLaboratorio from "@/img/mesa-laboratorio-1.jpg";
import mesaQuirurgica from "@/img/mesa-quirurgica-1.jpg";
import mesaTrabajo from "@/img/mesa-trabajo-1.jpg";
import planchaIndustrial from "@/img/plancha-industrial-1.jpg";
import tubosApoyo from "@/img/tubos-apoyo-1.jpg";
import vitrinaCurva from "@/img/vitrina-curva-1.jpg";
import vitrinaNormal from "@/img/vitrina-normal-1.jpg";
import barandales3d from "@/img/barandales-3d.jpg";
import escalera3d from "@/img/escalera-3d.jpg";
import caracol3d from "@/img/escalera-caracol-3d.jpg";
import calistenia3d from "@/img/calistenia-3d.jpg";
import marmita3d from "@/img/marmita-3d.jpg";
import repisa3d from "@/img/repisa-3d.jpg";
import trompo3d from "@/img/trompo-3d.jpg";

/**
 * Foto de cada producto, por su id en catalogo.ts. Son imágenes ilustrativas hechas con IA o en 3D:
 * al tener la foto real, se reemplaza el archivo en src/img. Sin foto, el producto sale en la lista de texto.
 */
export const fotos: Record<string, StaticImageData | undefined> = {
  "mesa-de-trabajo": mesaTrabajo,
  fregadero: fregadero,
  estanteria: estanteria,
  campana: campana,
  "carro-de-servicio": carroServicio,
  estufa: estufa,
  "mesa-fria": mesaFria,
  "buffet-caliente": buffetCaliente,
  "buffet-fria": buffetFrio,
  "mesa-quirurgica": mesaQuirurgica,
  "gabinete-medico": gabineteMedico,
  "lavamanos-quirurgico": lavamanosQuirurgico,
  "mesa-laboratorio": mesaLaboratorio,
  "anaquel-marimba": anaquelMarimba,
  "cesto-pedal": cestoBasura,
  "estante-cocina": estantePared,
  "banco-isla": bancoCocina,
  "tubos-apoyo": tubosApoyo,
  canceles: cancelesBano,
  "forro-paredes": forroParedes,
  "ganchos-rieles": ganchosRieles,
  "cuarto-frio": camaraRefrigerada,
  "mesa-deshuesado": mesaDeshuesado,
  "vitrina-expositora": vitrinaNormal,
  "vitrina-curva": vitrinaCurva,
  congelador: congeladorVertical,
  freidora: freidoraIndustrial,
  plancha: planchaIndustrial,
  asador: asadorIndustrial,
  "horno-conveccion": hornoConveccion,
  barandales: barandales3d,
  "escalera-barandales": escalera3d,
  "escalera-caracol": caracol3d,
  calistenia: calistenia3d,
  marmita: marmita3d,
  "repisa-mural": repisa3d,
  "trompo-pastor": trompo3d,
};
