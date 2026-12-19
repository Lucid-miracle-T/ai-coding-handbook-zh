import type {Term,Source,Catalog} from '../../types/content.js'
import {validate,validateCatalog} from '../../validate.js'

declare const external: unknown
const catalog: Catalog=validateCatalog(external)
const terms: Term[]=validate(external,catalog)
const title: string=terms[0].zh
const prompt: string|null=terms[0].prompt
const source: Source=terms[0].sources[0]
// @ts-expect-error status must be an approved literal
const badSource: Source={...source,status:'done'}
// @ts-expect-error related must be an array
const badTerm: Term={...terms[0],related:'git'}
// @ts-expect-error absence is not a valid analogy
const missingAnalogy: Term={...terms[0],analogy:undefined}
// @ts-expect-error typo on validated contract
terms[0].simlpe
// @ts-expect-error unknown JSON is not itself a validated term
const unvalidated: Term=external
