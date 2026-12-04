import React from 'react';
import {PropTypes} from 'prop-types';
import {Button, Col, ControlLabel, Form, FormControl, FormGroup, Glyphicon} from "react-bootstrap";
import Message from '@mapstore/components/I18N/Message';
import {mapPluiRequestAttributes} from '../utils/plui-evolution-feature-attributes';

export const PLUI_EVOLUTION_REQUEST_VIEWER = "PluiEvolutionRequestViewer";

export class PluiEvolutionRequestViewer extends React.Component {


    static propTypes = {
        openPanel: PropTypes.func,
        closeIdentify: PropTypes.func,
        closeViewer: PropTypes.func,
        response: PropTypes.object,
        index: PropTypes.number,
        viewerMode: PropTypes.bool,
        procedurePluiToExclude: PropTypes.object,
        attributeMappings: PropTypes.object
    };

    static defaultProps = {
        openPanel: () => {},
        closeIdentify: () => {},
        closeViewer: () => {},
        response: {features: []},
        index: 0,
        viewerMode: false,
        procedurePluiToExclude: { concertation: [], approbation: [] },
        attributeMappings: {}
    }

    constructor(props) {
        super(props);
        this.state= {
            index: 0
        }
    }

    componentWillMount() {
        this.setState({initialized: false, index: this.props.index});
    }

    render() {
        if (this.props.response.features.length > 0) {
            return (
                <div className="plui-evolution-request-viewer">
                    <Form>
                        {this.renderPluiRequestsNavigation()}
                        {this.renderPluiRequestInfo()}
                    </Form>
                </div>
            )
        } else {
            return null;
        }
    }

    /**
     * Affichage des boutons de navigations (précédent et suivant)
     * permettant de naviguer entre les demandes plui
     * @return {Element}
     */
    renderPluiRequestsNavigation() {
        if (!this.props.viewerMode) {
            return (
                <div className="button-navigation">
                    <button
                        type="button"
                        className="square-button-md btn btn-primary"
                        disabled={this.state.index === 0}
                        onClick={this.handleClickButtonDisplayTaskBefore}>
                        <Glyphicon glyph="glyphicon glyphicon-chevron-left"/>
                    </button>
                    <span>{ this.state.index + 1 } / {this.props.response.features.length}</span>
                    <button
                        type="button"
                        className="square-button-md btn btn-primary"
                        disabled={this.state.index === this.props.response.features.length - 1}
                        onClick={this.handleClickButtonDisplayTaskAfter}>
                        <Glyphicon glyph="glyphicon glyphicon-chevron-right"/>
                    </button>
                </div>
            )
        }
        return null;
    }

    /**
     * La rendition de la partie info de la demande plui
     */
    renderPluiRequestInfo() {
        const index = (this.props.viewerMode) ? this.props.index : this.state.index;
        const pluiRequest = mapPluiRequestAttributes(
            this.props.response.features[index].properties,
            this.props.attributeMappings
        );
        return (
            <div>
                <fieldset>
                    <FormGroup controlId="pluievolution.reference">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.reference.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            {pluiRequest.redmine_id}
                        </Col>
                    </FormGroup>
                </fieldset>
                <fieldset>
                    <FormGroup controlId="pluievolution.status">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.status.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            <b><Message msgId={pluiRequest.status}/></b>
                        </Col>
                    </FormGroup>
                </fieldset>
                <fieldset>
                    <FormGroup controlId="pluievolution.type">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.type.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            <Message msgId={"pluievolution.type."+pluiRequest.type}/>
                        </Col>
                    </FormGroup>
                </fieldset>
                <fieldset>
                    <FormGroup controlId="pluievolution.subject">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.subject.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            <FormControl componentClass="textarea"
                                         type="text"
                                         value={pluiRequest.subject}
                                         bsSize="small"
                                         rows={2}
                                         readOnly/>
                        </Col>
                    </FormGroup>
                </fieldset>
                <fieldset>
                    <FormGroup controlId="pluievolution.object">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.object.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            <FormControl componentClass="textarea"
                                         type="text"
                                         value={pluiRequest.object}
                                         bsSize="small"
                                         rows={4}
                                         readOnly/>
                        </Col>
                    </FormGroup>
                </fieldset>
                <fieldset>
                    <FormGroup controlId="pluievolution.pluiProcedure">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.pluiProcedure.title"/>
                        </ControlLabel>
                        <Col sm={8} >
                            {
                                 pluiRequest.plui_procedure ??
                                    (<Message msgId="pluievolution.pluiProcedure.empty"/>)
                            }
                        </Col>
                    </FormGroup>
                </fieldset>
                {!this.props.procedurePluiToExclude.concertation.includes(pluiRequest.plui_procedure) && <fieldset>
                    <FormGroup controlId="pluievolution.concertation">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.concertation.title"/>
                        </ControlLabel>
                        <Col sm={8}>
                            {
                                pluiRequest.concertation ??
                                (<Message msgId="pluievolution.concertation.empty"/>)
                            }
                        </Col>
                    </FormGroup>
                </fieldset>}
                {!this.props.procedurePluiToExclude.approbation.includes(pluiRequest.plui_procedure) && <fieldset>
                    <FormGroup controlId="pluievolution.approbation">
                        <ControlLabel className="col-sm-4">
                            <Message msgId="pluievolution.approbation.title"/>
                        </ControlLabel>
                        <Col sm={8}>
                            {
                                 pluiRequest.approbation ??
                                    (<Message msgId="pluievolution.approbation.empty"/>)
                            }
                        </Col>
                    </FormGroup>
                </fieldset>}
            </div>
        )
    }

    /**
     * La rendition des buttons d'actions
     */
    renderPluiRequestButtonValidation() {
        return (
            <div className="block-valid-form">
                <Button bsStyle="default" bsSize="large"
                        onClick={this.handleClickButtonCancelPluiRequest}>
                    <Message msgId="pluievolution.close"/>
                </Button>
                <Button className="validation-button" bsStyle="info" bsSize="large"
                        onClick={this.handleClickButtonOpenPluiRequest}>
                    <Message msgId="pluievolution.validate"/>
                </Button>
            </div>
        );
    }

    /**
     * L'action pour faire la mise à jour d'une tâche
     */
    handleClickButtonOpenPluiRequest = () => {
        this.props.openPanel(mapPluiRequestAttributes(
            this.props.response.features[this.state.index].properties,
            this.props.attributeMappings
        ));
        this.handleClickButtonCancelPluiRequest();
    }

    /**

     * L'action pour fermer la view
     */
    handleClickButtonCancelPluiRequest = () => {
        if (this.props.viewerMode) {
            this.props.closeViewer();
        } else {
            this.props.closeIdentify();
        }
    }

    /**
     * Action pour afficher la demande plui suivante
     */
    handleClickButtonDisplayTaskAfter = (event) => {
        event.preventDefault();
        this.setState((prevState) => ({
            index: prevState.index + 1
        }), () => {
            if (this.props.onNavigate) {
                this.props.onNavigate(this.state.index);
            }
        });
    }

    /**
     * Action pour afficher la demande plui précédente
     */
    handleClickButtonDisplayTaskBefore = (event) => {
        event.preventDefault();
        this.setState((prevState) => ({
            index: prevState.index - 1
        }), () => {
            if (this.props.onNavigate) {
                this.props.onNavigate(this.state.index);
            }
        });
    }
}
