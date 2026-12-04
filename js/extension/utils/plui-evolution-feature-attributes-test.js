import expect from 'expect';
import {mapPluiRequestAttributes} from './plui-evolution-feature-attributes';

describe('PLUi Evolution feature attribute mapping', () => {
    it('uses configured GeoServer attributes and preserves unmapped fields', () => {
        const request = mapPluiRequestAttributes({
            statut: 'En cours',
            subject: 'Objet'
        }, {status: 'statut'});

        expect(request.status).toEqual('En cours');
        expect(request.subject).toEqual('Objet');
    });
});
