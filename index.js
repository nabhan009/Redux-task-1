const redux = require("redux")
const {createStore , combineReducers} = redux;

const BUY_CAKE = "BUY_CAKE"
const BUY_ICE = "BUY_ICE"

const buycake =()=>{
    return{
        type : BUY_CAKE
    }
}
const buyice =()=>{
    return{
        type : BUY_ICE
    }
}

 const initialStateIce = {
    numberofice : 10
}
const initialStateCake = {
    numberofCake : 10
}

const cakereducer =(state = initialStateCake,action)=>{
    switch(action.type){
        case 'BUY_CAKE' :
            return {
                ...state,
                numberofCake :state.numberofCake-1
            };
            default :
            return state
    }
}
const icereducer =(state = initialStateIce,action)=>{
    switch(action.type){
        case 'BUY_ICE' :
            return {
                ...state,
                numberofIce :state.numberofice-1
            };
            default :
            return state
    }
}

const rootReducer = combineReducers({
    cake:cakereducer,
    ice :icereducer
})

const store = createStore(rootReducer);
console.log("initialState",store.getState());

store.subscribe(()=>console.log("initialState",store.getState()))
store.dispatch(buycake())
store.dispatch(buyice())