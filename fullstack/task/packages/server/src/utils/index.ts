import * as xml2js from 'xml2js';
export function tagNameProcessor(name: string) {
    switch (name) {
        case 'radek':
            return 'rows';
        case 'kurzy':
            return 'data';
        case 'tabulka':
            return 'table';
        default:
            return name;
    }
}

export function attrNameProcessor(name: string) {
    switch (name) {
        case 'kod':
            return 'code';
        case 'mena':
            return 'currency';
        case 'mnozstvi':
            return 'amount';
        case 'kurz':
            return 'exchangeRate';
        case 'zeme':
            return 'country';
        default:
            return name;
    }
}

export function attrValueProcessor(value: string, name: string) {
    switch (name) {
        case 'mnozstvi':
            return parseInt(value);
        case 'kurz':
            return parseFloat(value.replace(',', '.'));
        default:
            return value;
    }
}

export async function parseXmlToJson<T>(
    xml: string,
    processors = {
        tagName: tagNameProcessor,
        attrName: attrNameProcessor,
        attrValue: attrValueProcessor,
    },
) : Promise<Array<T>>{
    const jsonRes = await xml2js.parseStringPromise(xml, {
        tagNameProcessors: [processors.tagName],
        attrNameProcessors: [processors.attrName],
        attrValueProcessors: [processors.attrValue],
        explicitArray: false,
        attrkey: 'value',
    });
  return jsonRes?.data?.table?.rows.map((row: { value?: T }) => row.value);
}
