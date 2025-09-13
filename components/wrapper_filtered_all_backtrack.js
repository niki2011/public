function setComponentData(callback, data) {

    // console.log('setComponentData', this)

    callback(data);


}


function checkPerc() {

    // console.log('setComponentData', this)

    var sumN = 0
    var lessN = -0.5
    document.querySelectorAll('.perc_num').forEach(d => {
        var n = Number(d.textContent.replace('%', ''))
        if (n < lessN) n = lessN
        sumN += n

    })


    console.log({ sumN });


}



let sumInPositions = 0

const calcEarning = ({ perc, amount, leverge, n }) => {


    sumInPositions += amount * n

    const amountLever = amount
    const percDivide = perc / 100

    const calcEarnIncr = amount + (amount * percDivide)
    const calcDiff = calcEarnIncr - amount
    // const calcDiffLeverage = Number(calcDiff.toFixed(2)) * leverge
    const calcDiffLeverage = Number(calcDiff.toFixed(2))
    console.log({ calcDiffLeverage })
    return calcDiffLeverage * n
}

const calcAllEarning = () => {
    const calcEarning = calcByType.currency.earn + calcByType.indicies.earn + calcByType.commodities.earn + calcByType.stocks.earn + calcByType.binance.earn
    return Number(calcEarning.toFixed(2))
    return Number(calcEarning.toFixed(2))

    const arry = [
        calcEarning(calcByType.currency),
        calcEarning(calcByType.indicies),
        calcEarning(calcByType.commodities),
    ]

    const initialValue = 0;
    const sumWithInitial = arry.reduce(
        (accumulator, currentValue) => accumulator + currentValue,
        initialValue,
    );

    return Number(sumWithInitial.toFixed(2))

}

window.calPrices = 0;

window.calcByType = {
    "binance": { perc: 0, amount: 50, leverge: 50, n: 0, earn: 0 },
    "currency": { perc: 0, amount: 50, leverge: 30, n: 0, earn: 0 },
    "indicies": { perc: 0, amount: 100, leverge: 20, n: 0, earn: 0 },
    "commodities": { perc: 0, amount: 150, leverge: 10, n: 0, earn: 0 },
    "stocks": { perc: 0, amount: 150, leverge: 10, n: 0, earn: 0 },
}

const percDiff = (currentPrice, tradePrice) => {
    const calc = (currentPrice - tradePrice) / currentPrice * 100.0
    return Number(calc.toFixed(2))

}

function randomIntFromInterval(min, max) { // min and max included 
    return Math.floor(Math.random() * (max - min + 1) + min)
}

var myArray = []


Vue.component('wrapper-component-filtered', {
    props: [],
    template: /*html*/`
    <div  class="thumbnails">
        <a v-show="!yKey" class="load result" href="javascript:;" width="219.42857142857142" height="147.71428571428572">
            <div ref="accountValue" class="holder_results"> {{priceAmountotal}} </div>
            <div ref="accountValueToday" class="holder_results"> {{priceDiffTotal}} </div>
        </a>
        <comp_zoom v-show="yKey" ></comp_zoom>

        <load 
        v-for="boughtData in this.list_buys" 
        v-show="boughtData.active" :link="link" 
        :boughtData="boughtData" 
        v-on:setComponentNotify="setComponentNotifyWrapper"  
        v-on:setComponentNotifyWs="setComponentNotifyWrapperWs"
        v-on:setComponentVolatilityWs="setComponentVolatilityWrapperWs">

        </load>
    </div>

    `,
    data() {
        return {
            userProfile: '',
            url: '',
            priceDiffTotal: 13,
            priceAmountotal: 10,
            link: 'trdmultitest',
            accountStart: 3345.44,
            accountStartToday: 3281.36,
            typeTrade: 'binance',
            socket: null,
            socketFiltered: null,
            yKey: false,
            wsConn: false,
            linkGetList: `http://${window.location.hostname}:9998/utilsbacktrack/getpositionsbacktrack?key=klassk900sak9`,
            // linkGetList: `http://${window.location.hostname}:9998/utilsbacktrack/getsymbolsfilterdtrading212?key=klassk900sak9`,
            linkGetListBin: `http://${window.location.hostname}:9998/utilsbacktrack/getsymbolsfilterdcrypto?key=klassk900sak9`,
            symbols: [],
            list_buys: [],
            list_sell: [],
            bought_list: [],
            candleNames: []
        }
    },
    computed: {
        getCanvasData() {

            console.log('getCanvasData')
        },
        showIs() {

            return this.yKey
        }

    },

    mounted: function () {

        setTimeout(() => {
           this.calculateEraning()
        }, 2000)

        const $this = this
        document.onkeydown = function (e) {
            e.stopPropagation()

            var objEv = window.event ? event : e
            // alert(objEv.keyCode)
            // Ctrl + Q
            if (objEv.keyCode === 89) {
                // console.log('ctrldown')
                $this.yKey = true
                // this.$forceUpdate();
                // this.$set(this.yKey, 'edited', this.yKey)



            }
        }

        document.onkeyup = function (e) {
            // e.stopPropagation()

            var objEv = window.event ? event : e

            // Ctrl + Q
            if ($this.yKey) {
                // console.log('ctrlup')
                $this.yKey = false

            }
        }


        this.getList()


        this.$root.$on('correlateSymbol', symbol => {

            console.log('correlateSymbol:  ', symbol)
            console.log(' this.socket:  ', this.socket)
            this.socket.send(JSON.stringify({ type: 'correlationWs', data: { symbol } }))
            this.socket.send(JSON.stringify({ type: 'correlationWsBin', data: { symbol } }))
        })

    },
    methods: {

        // var socket = null

        calculateEraning:function() {

            const amountDiv = this.$refs.accountValue
            const percDiv = this.$refs.accountValueToday
            percDiv.style.color = window.calPrices > 0 ? 'green' : 'red'

            const priceAmountotal = calcAllEarning()
            amountDiv.style.color = priceAmountotal > 0 ? 'green' : 'red'

            // percLinecDiv.style.background = colorDiff
            this.priceDiffTotal = window.calPrices.toFixed(2) + '%'
            this.priceAmountotal = priceAmountotal + '$'




            console.table(calcByType)
        },


        updateAccountDiff: function (accountNow) {


            var pln = this.$refs.accountValue


            // var accountNow = el[0].textContent.trim()
            //     .replace('€', '')
            //     .replace(',', '')

            var color = 'white'

            var calcDif = accountNow - this.accountStart

            color = calcDif > 0 ? 'green' : 'red'

            if (calcDif === 0) color = 'white'

            pln.style.color = color

            pln.textContent = calcDif.toFixed(2) + ' €'


        },
        updateAccountDiffToday: function (accountNow) {


            var pln = this.$refs.accountValueToday


            // var accountNow = el[0].textContent.trim()
            //     .replace('€', '')
            //     .replace(',', '')

            var color = 'white'

            var calcDif = accountNow - this.accountStartToday

            color = calcDif > 0 ? 'green' : 'red'

            if (calcDif === 0) color = 'white'

            pln.style.color = color

            pln.textContent = calcDif.toFixed(2) + ' €'


        },

        conn: function () {
            let boolStop = false
            let socket = this.socket
            let typeTrade = this.typeTrade


            console.log('conn')
            socket = new WebSocket(`ws://${window.location.hostname}:9998`);
            socket.onclose = (event) => {
                console.log('close:    ', { event })
            };
            socket.onmessage = (event) => {
                // this.calculateEraning()


                const res = JSON.parse(event.data)


                if (boolStop) return

                switch (res.type) {
                    // case typeTrade:
                    //     onCryptoSend(res.data)
                    //     break;


                    case 'binanceWs':

                        console.log('binanceWs')
                        console.log({ res })
                        this.sendWsToComponent(res.data.symbol, Number(res.data.price))

                        break;

                    case 'volatilityWs':

                        console.log('volatilityWs')
                        // console.log({res})

                        this.sendVolatilityWsToComponent(res.data.symbol, res.data.pip)

                        break;

                    case 'currenciesWs':

                        this.sendWsToComponent(res.data.symbol, res.data.price)

                        break;
                    case 'indiciesWs':

                        this.sendWsToComponent(res.data.symbol, res.data.sellPrice)

                        break;
                    case 'commoditiesWs':

                        this.sendWsToComponent(res.data.symbol, res.data.sellPrice)

                        break;
                    case 'stocksWs':

                        this.sendWsToComponent(res.data.symbol, res.data.sellPrice)

                        break;
                    case 'removeFilteredWs':

                        this.removeItem(res.data)

                        break;
                    case 'addFilteredWs':

                        // this.removeItem(res.data)
                        let b = {}

                        if (res.data.type === 'binance') {
                            b.valutename = res.data.symbol.replace('USDT', ''),
                                b.price = 0
                            b.ta_id = randomIntFromInterval(500, 50000)
                            // alert('yes')
                            this.addToListBoughtBin(b)

                        }

                        else {

                            b.valutename = res.data.symbol,
                                b.symbol = res.data.name,
                                b.price = 0
                            b.ta_id = randomIntFromInterval(5000, 500000)

                            this.addToListBought(b)

                        }

                        break;
                    // case 'newBuyWs':

                    //     // console.log('newBuyWs:  ', res.data)


                    //     this.addToListBought
                    //     (res.data)
                    //     break;
                    // case 'removeBuyWs':

                    //     console.log('removeBuyWs:  ', res.data)

                    //     this.removeItem(res.data)
                    //     break;
                    case 'acccountValueTrade212Ws':

                        // console.log('acccountValueTrade212Ws:  ', res.data)

                        this.updateAccountDiff(Number(res.data.accountNow))
                        this.updateAccountDiffToday(Number(res.data.accountNow))
                        break;


                    case 'notifyFilteredWs':
                        this.heiglihtComponent(res.data)

                        break;

                }


            }
            socket.onerror = (err) => console.error(err.message);
            socket.onopen = (event) => {
                console.log('onopen')
                console.log({ socket })
                this.socket = socket

                // socket.send('crypto');
                // socket.send(typeTrade);
                // socket.send(typeTrade + 'Ws');
            }

        },


        conn_filtered: function () {
            let socket = this.socketFiltered


            console.log('conn')
            socket = new WebSocket(`ws://${window.location.hostname}:9999`);
            socket.onclose = (event) => {
                console.log('close:    ', { event })
            };
            socket.onmessage = (event) => {

                // this.calculateEraning()

                const res = JSON.parse(event.data)



                switch (res.type) {
                    // case typeTrade:
                    //     onCryptoSend(res.data)
                    //     break;


                    case 'notifyFilteredWs':

                        this.heiglihtComponent(res.data)

                        break;

                }


            }
            socket.onerror = (err) => console.error(err.message);
            socket.onopen = (event) => {
                console.log('onopen')
                console.log({ socket })
                // socket.send('crypto');
                // socket.send(typeTrade);
                // socket.send(typeTrade + 'Ws');
            }

        },


        // linkGetCandle: ((symbolName) => `http://${window.location.hostname}:9998/utils/indicies_comm?symbol=${encodeURIComponent(symbolName)}&key=klassk900sak9`),

        // linkGetCandleBin: (symbolName => `http://${window.location.hostname}:9000/utils/binance?symbol=${symbolName}&interval=1h&limit=200&key=klassk900sak9`),
        linkGetCandle: (symbolName => `http://${window.location.hostname}:9998/utilsbacktrack/binTimeSeries1h?interval=1h&symbol=${encodeURIComponent(symbolName)}&key=klassk900sak9`),
        linkGetCandleBin: (symbolName => `http://${window.location.hostname}:9998/utilsbacktrack/binTimeSeries1h?interval=1h&symbol=${encodeURIComponent(symbolName)}&key=klassk900sak9`),


        setComponentNotifyWrapper: function (ta_id, callback, highlightcallback) {

            // console.log('setComponentData', this)


            let boughtBySymbolFiltered = this.list_buys.find(fb => fb.ta_id === ta_id)

            boughtBySymbolFiltered.notifyData = callback
            boughtBySymbolFiltered.highlightWs = highlightcallback


        },
        setComponentNotifyWrapperWs: function (ta_id, callback) {

            // console.log('setComponentData', this)


            let boughtBySymbolFiltered = this.list_buys.find(fb => fb.ta_id === ta_id)

            boughtBySymbolFiltered.notifyDataWs = callback


        },

        setComponentVolatilityWrapperWs: function (ta_id, callback) {

            console.log('setComponentVolatilityWrapperWs')


            let boughtBySymbolFiltered = this.list_buys.find(fb => fb.ta_id === ta_id)

            boughtBySymbolFiltered.notifyDataWsVolatility = callback


        },


        removeItem: function (symbol) {

            const items = this.list_buys
                .filter(b => b.symbol === symbol)

            if (!items) return
            if (!items.length) return
            console.log({ items })

            items.map(item => {

                item.active = false

            })

            // console.log({list_buys})

            // this.list_buys = list_buys

        },

        buildLists: function (bought) {



            const list_buys = bought
                .filter(b => b.path === '/simulate/buy')
                .map(b => {
                    b.symbol = b.valutename
                    b.active = true
                    b.last_price = b.price
                    b.notifyData = null
                    b.notifyDataWs = null
                    b.notifyDataWsVolatility = null
                    return b
                })

            const list_sell = bought
                .filter(b => b.path === '/simulate/sell')
                .map(b => {
                    b.symbol = b.valutename
                    b.active = true
                    b.last_price = b.sell_price
                    b.notifyData = null
                    b.notifyDataWs = null
                    b.notifyDataWsVolatility = null
                    return b
                })


            this.list_buys = [...this.list_buys, ...list_buys]
            this.list_sell = [...this.list_sell, ...list_sell]
        },


        appendToBoughList: function (b) {


            // const bought_list = []
            if (!this.bought_list.length) {
                this.bought_list.push({
                    symbol: b.symbol,
                    nextCandle: this.nextCandle,
                    // setComponentData: this.setComponentData,
                    data: [],
                    arry: [b]
                })

                return
            }

            const boughtBySymbol = this.bought_list.find(fb => fb.symbol === b.symbol)
            if (boughtBySymbol) boughtBySymbol.arry.push(b)
            else {
                this.bought_list.push({
                    symbol: b.symbol,
                    nextCandle: this.nextCandle,
                    // setComponentData: this.setComponentData,
                    data: [],
                    arry: [b]
                })
            }


        },



        setCandleData: function (symbol, data) {
            let boughtBySymbolFiltered = this.list_buys.filter(fb => fb.symbol === symbol)


            boughtBySymbolFiltered.forEach(boughtBySymbol => {

                boughtBySymbol.data = [...data]
                boughtBySymbol.notifyData([...data])

            })

        },
        heiglihtComponent: function (symbol) {
            let boughtBySymbolFiltered = this.list_buys.filter(fb => fb.symbol === symbol)

            boughtBySymbolFiltered.forEach(boughtBySymbol => {

                boughtBySymbol.highlightWs()

            })

        },

        sendWsToComponent: function (symbol, price) {
            let boughtBySymbolFiltered = this.list_buys.filter(fb => fb.symbol === symbol)

            boughtBySymbolFiltered.forEach(boughtBySymbol => {

                boughtBySymbol.notifyDataWs(price)

            })

        },

        sendVolatilityWsToComponent: function (symbol, pip) {
            let boughtBySymbolFiltered = this.list_buys.filter(fb => fb.symbol === symbol)

            boughtBySymbolFiltered.forEach(boughtBySymbol => {

                boughtBySymbol.notifyDataWsVolatility(pip)

            })

        },


        plot: function (symbolsArg) {
            console.log({ symbolsArg: symbolsArg.length })
            if (!symbolsArg.length) {

                if (!this.wsConn) {

                    this.conn()
                    this.conn_filtered()

                    this.wsConn = true

                }

                // this.removeItem("9c9a0b8d-4e00-4fe6-bbd3-5115bf8b354f")

                return
            }

            console.log('symbolsArg.length:  ', symbolsArg.length)

            var symbolName = symbolsArg[0]

            fetch(this.linkGetCandle(symbolName))
                .then(res => res.json())
                .then(res => {

                    console.log({ res })

                    this.setCandleData(symbolName, res.data)



                    symbolsArg.shift()
                    this.plot(symbolsArg)

                })
                .catch(e => {
                    console.error(e)


                    symbolsArg.shift()
                    this.plot(symbolsArg)

                })
        },


        plotBin: function (symbolsArg) {
            console.log({ symbolsArg: symbolsArg.length })
            if (!symbolsArg.length) {

                // if (!this.wsConn) {

                //     this.conn()
                //     this.conn_filtered()

                //     this.wsConn = true

                // }

                // this.removeItem("9c9a0b8d-4e00-4fe6-bbd3-5115bf8b354f")

                return
            }

            console.log('symbolsArg.length:  ', symbolsArg.length)

            var symbolName = symbolsArg[0]

            fetch(this.linkGetCandleBin(symbolName))
                .then(res => res.json())
                .then(res => {

                    console.log({ res })



                    this.setCandleData(symbolName, res.data)



                    symbolsArg.shift()
                    this.plotBin(symbolsArg)

                })
                .catch(e => {
                    console.error(e)


                    symbolsArg.shift()
                    this.plotBin(symbolsArg)

                })
        },

        nextCandle: function (arry) {

            // console.log('nextCandle', {arry})
            if (arry.length) return



        },


        startFetching: function (symbols) {

            console.log({ symbols: this.symbols })

            this.plot([...symbols])

        },


        startFetchingBin: function (symbols) {

            console.log({ symbols })

            this.plotBin([...symbols])

        },


        addToListBoughtBin
            : function (bought) {
                let b = bought

                const id_next = this.list_buys.length ? this.list_buys
                    .map(l => l.ta_id)
                    .sort((a, b) => b - a)[0] + 1 : 0

                console.log({ b })





                // const rndInt = randomIntFromInterval(100, 1000)


                // b.ta_id = id_next
                // b.ta_id = rndInt
                // b.symbol = b.valutename
                const valutename = b.valutename + 'USDT'
                b.valutename = valutename
                b.symbol = valutename
                b.name = valutename
                // b.price = valutename
                b.linkPath = 'trdmultitest'


                b.last_price = b.price
                b.positionId = b.ta_id
                b.notifyData = null
                b.active = true
                b.notifyDataWs = null
                b.notifyDataWsVolatility = null
                console.log({ b })

                // const list_buys = []


                // if (!this.list_buys.length) {

                //     alert('yes')
                //     this.processBought([b], this.startFetchingBin)

                //     return


                // }

                this.list_buys.push(b)





                const boughtBySymbol = this.bought_list.find(fb => fb.symbol === b.symbol)
                if (boughtBySymbol) boughtBySymbol.arry.push(b)
                else {
                    this.bought_list.push({
                        symbol: b.symbol,
                        nextCandle: this.nextCandle,
                        // setComponentData: this.setComponentData,
                        data: [],
                        arry: [b]
                    })
                }

                this.symbols = this.bought_list.map(b => b.symbol)


                this.plotBin([b.symbol])

                const { bought_list, list_buys } = this

                console.log({ bought_list, list_buys })


            },


        addToListBought
            : function (bought) {
                let b = bought

                const id_next = this.list_buys.length ? this.list_buys
                    .map(l => l.ta_id)
                    .sort((a, b) => b - a)[0] + 1 : 0





                // const rndInt = randomIntFromInterval(100, 1000)


                b.symbol = b.valutename
                b.name = b.symbol
                b.last_price = b.price
                b.notifyData = null
                b.active = true
                b.notifyDataWs = null
                b.notifyDataWsVolatility = null
                console.log({ b })


                if (!this.list_buys.length) {


                    this.processBought([b], this.startFetching)

                    return


                }

                this.list_buys.push(b)





                const boughtBySymbol = this.bought_list.find(fb => fb.symbol === b.symbol)
                if (boughtBySymbol) boughtBySymbol.arry.push(b)
                else {
                    this.bought_list.push({
                        symbol: b.symbol,
                        nextCandle: this.nextCandle,
                        // setComponentData: this.setComponentData,
                        data: [],
                        arry: [b]
                    })
                }

                this.symbols = symbols = this.bought_list.map(b => b.symbol)


                this.plot([b.valutename])

                const { bought_list, list_buys } = this

                console.log({ bought_list, list_buys })


            },

        processBought: function (bought, startFetching) {


            console.log({ bought })


            this.buildLists(bought)


            this.list_buys.forEach(b => {

                this.appendToBoughList(b)

            })


            console.log({ bought })



            this.symbols = this.bought_list.map(b => b.symbol)
            const symbols = bought.map(b => b.symbol)



            // this.startFetching()
            startFetching(symbols)



        },

        getList: function () {
            console.log('getList')

            let symbols = null;

            fetch(this.linkGetList)
                .then(res => res.json())
                .then(bought => {
                    // conn()

                    // this.processBought(bought)
                    this.processBought(bought, this.startFetching)



                })


            fetch(this.linkGetListBin)
                .then(res => res.json())
                .then(bought => {
                    // conn()
                    bought = []
                    const boughtMaped = bought.map(b => {
                        b.symbol = b.valutename + 'USDT'
                        b.name = b.valutename + 'USDT'
                        b.valutename = b.valutename + 'USDT'
                        b.linkPath = 'trdmultitest'


                        b.last_price = b.price
                        b.positionId = b.ta_id
                        b.notifyData = null
                        b.active = true
                        b.notifyDataWs = null
                        b.notifyDataWsVolatility = null

                        return b
                    })

                    this.processBought(boughtMaped, this.startFetchingBin)


                })





        }
    }

})




Vue.component('load', {
    props: ['boughtData', 'setComponentNotify'],
    template: /*html*/`     
    <a ref="component" style="background-color: rgb(37, 37, 37);" class="load" target="_blank" :href="linkMulti" width="1024" height="542.5" :title="name">
            <div class="holder">
                <div ref="perc" class="float_divs perc_num"></div>
                <div class="float_divs">
                    <div ref="percLine"></div>
                </div>
                <div class="float_divs" style="">{{name}}</div>
            </div>
            
            <figure ref="figure" class="zoom" @mouseenter="sendImageToZoom" @mouseleave="resetZoom"  @mousemove="zoom(event)"
            style=" 
                   background-position: 98.2% 59.7865%;">
<img ref="img" src="">
</figure>
            <div ref="bottom_holder" class="holder bottom_holder">
                <div ref="heat" class="float_divs">Heat</div>
                

                <div  ref="puls" class="float_divs diffs">
         
                </div>        
    </a>
    
          
  `,
    data() {
        return {
            data: null,
            symbol: '',
            link: '',
            type: '',
            name: '',
            yKey: false,
            imgSrc: 'imgSrc sasa',
            magnify: 3,
            lastPrice: 0,
            priceDiffs: [],
            lastPercChange: -100,
            canvasSize: {
                width: 240,
                height: 120,
            },
            maxValDiffDiv: 0.1,
            changeDiff: 0.01,
            maxSpliceValue: 500,
            maxSpliceValueDiff: 20,
            multiplyLineDiv: 5,
            diffDivLen: 16,
            priceList: [],
        }
    },
    mounted: function () {



        console.log({ boughtData: this.boughtData })

        this.img = this.$refs.img


        const { symbol, ta_id, posting_date, price, linkPath, name, positionId, type, direction, closedPrice, position } = this.boughtData



        if (linkPath === 'trdmultitest') {
            this.$refs.heat.style.color = 'yellow'
        }

        this.type = type
        this.link = linkPath
        this.name = name
        this.symbol = symbol
        this.ta_id = ta_id
        this.posting_date = posting_date
        this.price = price
        this.positionId = positionId
        this.direction = direction
        this.position = position
        this.closedPrice = closedPrice

        // console.log({ $this: this })


        const diffsEl = this.$refs.puls


        var diffsElClone = diffsEl.cloneNode()

        this.diffsElClone = diffsElClone





        this.$emit('setComponentNotify', ta_id, this.setComponentNotifyComp.bind(this), this.highlight.bind(this))
        this.$emit('setComponentNotifyWs', ta_id, this.onCryptoSendWs.bind(this))
        this.$emit('setComponentVolatilityWs', ta_id, this.onVolatilitySendWs.bind(this))



    },
    computed: {
        linkMulti() {

            // return `http://localhost:3000/${this.link}/${encodeURIComponent(this.symbol)}?name=${this.name}&type=${this.type}`
            return `http://localhost:3000/trdmultitest/${encodeURIComponent(this.symbol)}?name=${this.name}&type=${this.type}&positionId=${this.positionId}`
        }

    },
    methods: {

        sellBacktrack: function (lastPriceOpen) {
            console.log('sell_click')

            fetch(`http://localhost:9998/utilsbacktrack/tradeclosepositions?id=${encodeURIComponent(this.positionId)}&key=klassk900sak9&price=${lastPriceOpen}`),
            // fetch(`http://localhost:9998/utilsbacktrack/tradeclosepositions?id=66b8f6207adc257789cb4e32&key=klassk900sak9&price=0.607`),

                this.closedPrice = lastPriceOpen


        },


        sendImageToZoom: function () {
            console.log('sendImageToZoom')
            // this.$root.$emit('sendImage',this.img)
            this.$root.$emit('sendImage', this.imgSrc)
            this.$root.$emit('correlateSymbol', this.symbol)


        },


        highlight: function () {
            const obj = this.$refs.component
            // obj.style.outline = '5px solid purple';
            obj.classList.add('blink_outline')

            setTimeout(function () {
                // obj.style.outline = '';
                obj.classList.remove('blink_outline')
            }, 30000);
        },


        highlightIncr: function (color, n) {
            const obj = this.$refs.heat

            // if (n > 10) return
            obj.style.background = color;
            const $this = this
            console.log('highlightIncr')
            // console.log({color,n})
            setTimeout(function () {
                obj.style.background = '';
                n++;
                // $this.highlightIncr(color,n)
            }, 10000);
        },


        resetZoom: function (e) {
            // alert('resetZoom')
            this.img.style.opacity = 1
            this.mousein = false
            // e.offsetX = 0;
            // e.offsetY = 0;
        },


        zoom: function (e) {
            // console.log(e)
            this.mousein = true

            if (!e.altKey) {
                this.img.style.opacity = 1
                // e.offsetX = 0;
                // e.offsetY = 0;
                // return
            }
            else {

                // this.img.style.opacity = 0
                // return

            }
            const zoomVal = 90
            var zoomer = e.currentTarget;
            e.offsetX ? offsetX = e.offsetX : offsetX = e.touches[0].pageX
            e.offsetY ? offsetY = e.offsetY : offsetX = e.touches[0].pageX
            x = offsetX / zoomer.offsetWidth * zoomVal + 6
            y = offsetY / zoomer.offsetHeight * zoomVal - 3
            zoomer.style.backgroundPosition = x + '% ' + y + '%';
            this.$root.$emit('onZoom', e)
        },


        genDivElPerc: function (perc) {
            // var maxVal =  this.type==='currency' ? 0.01 : this.maxValDiffDiv
            var maxVal = this.maxValDiffDiv

            // if (this.type==='currency')

            var colorDiff = perc > 0 ? 'green' : 'red'
            var diffVal = perc < 0 ? 0 - perc : perc
            var value = percDiff(maxVal, diffVal)


            var h = 100 - value
            if (diffVal > maxVal) h = 100
            var top = 100 - h



            var div = document.createElement("div")

            div.classList.add('diff_divs')
            div.setAttribute('style', 'top:' + top + '% !important')

            div.style.background = colorDiff
            div.style.height = h + "%"
            div.style.top = top + "%"


            return div

        },



        setPercChangeView: function () {



            const diffsEl = this.$refs.puls

            const priceList = this.priceList



            var maxSpliceValueDiff = this.maxSpliceValueDiff

            var calcPercDiffLast = 0

            const divDiffs = document.createElement('div')

            let divArry = []

            // console.log({ priceList: this.priceList.length })

            for (var i = 1; i < priceList.length; i++) {

                var perc = 0;
                var calcPercDiff = percDiff(
                    Number(priceList[i].price),
                    Number(priceList[i - 1].price)
                )
                if (!calcPercDiff) continue
                // console.log({ calcPercDiff })
                calcPercDiffLast = calcPercDiff


                // console.log({ calcPercDiff })
                var divEl = this.genDivElPerc(calcPercDiff)

                divArry.push({
                    divEl,
                    calcPercDiff,
                })

            }

            if (priceList.length > maxSpliceValueDiff) {

                this.priceList.shift()



            }

            divArry = divArry
                .splice(divArry.length - this.diffDivLen, this.diffDivLen)
                .map(o => o.divEl)

            divArry.forEach(d => {
                divDiffs.appendChild(d)

            })


            // console.log(divDiffs)
            diffsEl.innerHTML = divDiffs.innerHTML








        },


        setPercChangeViewDiffs: function () {



            const diffsEl = this.$refs.puls

            const priceDiffs = this.priceDiffs



            var maxSpliceValue = this.maxSpliceValue

            var calcPercDiffLast = 0

            const divDiffs = document.createElement('div')

            let divArry = []

            // console.log({ priceList: this.priceList.length })

            for (var i = 1; i < priceDiffs.length; i++) {

                var perc = 0;
                var calcPercDiff = priceDiffs[i]
                // var calcPercDiff = percDiff(
                //     Number(priceList[i].price),
                //     Number(priceList[i - 1].price)
                // )
                // if (!calcPercDiff) continue
                // console.log({ calcPercDiff })
                calcPercDiffLast = calcPercDiff


                // console.log({ calcPercDiff })
                var divEl = this.genDivElPerc(calcPercDiff)

                divArry.push({
                    divEl,
                    calcPercDiff,
                })

            }

            if (priceDiffs.length > maxSpliceValue) {

                this.priceDiffs.shift()



            }

            divArry = divArry
                .splice(divArry.length - this.diffDivLen, this.diffDivLen)
                .map(o => o.divEl)

            divArry.forEach(d => {
                divDiffs.appendChild(d)

            })


            // console.log(divDiffs)
            diffsEl.innerHTML = divDiffs.innerHTML








        },



        onVolatilitySendWs: function (volatility) {

            // console.log({
            //     volatility,
            //     symbol:this.name
            // })

            this.$refs.heat.style.color = '#fff'

            this.$refs.heat.textContent = volatility

        },


        onCryptoSendWs: function (priceWs) {

            if (this.closedPrice) {
                this.$refs.heat.style.background = 'purple'
                return
            }

            // console.log('onCryptoSendWs')

            // console.log({ priceWs, symbol: this.symbol })


            this.priceList.push({
                t: new Date().getTime(),
                price: priceWs
            })

            this.priceList.sort((a, b) => a.t - b.t)


            const { data, symbol } = this


            // if (!this.price) {
            //     this.price = dataAdded[data.length - 1][1]
            // }


            const price = priceWs

            // console.log({ price, symbol })


            let dataAdded = [...data]

            const [openTime, open, high, low, close, volume] = dataAdded[data.length - 1]

            if (high > priceWs) dataAdded[data.length - 1][2] = priceWs   // high
            if (low < priceWs) dataAdded[data.length - 1][3] = priceWs   // high
            dataAdded[data.length - 1][4] = priceWs


            this.buildCanvase(
                // { symbol, ta_id, price, posting_date },
                dataAdded

            )

            // this.setPercChangeView()


        },

        buildCanvase: function (json) {


            const { symbol, ta_id, posting_date } = this

            // const lastPrice = Number(json[json.length - 1][4])
            const lastPriceOpen = Number(json[json.length - 1][1])

            const price = lastPriceOpen

            // const lastPrice = this.closedPrice ? Number(this.closedPrice) : Number(json[json.length - 1][4])
            // const lastPrice = this.closedPrice ? Number(this.closedPrice) : Number(json[json.length - 1][4])
            const lastPrice = Number(json[json.length - 1][4])
            // if (this.closedPrice) {
            //     alert( this.price)
            //     // alert( priceIs)


            // }

            let percDiffValue = null

            if (this.position === 'sell') {

                percDiffValue = percDiff(
                    // lastPrice,
                    this.price,
                    lastPrice
                    // priceIs
                    // this.lastPrice
                    // pricesLast[ta_id]
                    // pricesLast[ta_id] 
                )

            }

            else {

                percDiffValue = percDiff(
                    // lastPrice,
                    lastPrice,
                    // priceIs
                    this.price
                    // this.lastPrice
                    // pricesLast[ta_id]
                    // pricesLast[ta_id] 
                )

            }
            const leverage = window.calcByType[this.type].leverge
            const amount = window.calcByType[this.type].amount
            const percDiffValueIs = Number(percDiffValue.toFixed(2))
            const percDiffValueDivide = Number(percDiffValue.toFixed(2)) / 100

            console.log({ percDiffValueIs, amount })
            // console.log({amount: amount + (amount * percDiffValueDivide)})

            const amountLeverage = amount * leverage
            let calcAmount = amountLeverage + (amountLeverage * percDiffValueDivide)
            calcAmount -= amountLeverage

            calcAmount = Number(calcAmount.toFixed(2))
            console.log({ calcAmount })
            window.calPrices += percDiffValueIs
            window.calcByType[this.type].perc += percDiffValueIs
            window.calcByType[this.type].earn += calcAmount
            window.calcByType[this.type].n++

            // if (this.type === 'currency' && Number(percDiffValue) < -0.3) {
            //     // alert(this.symbol + '  : ' + percDiffValue)
            //     window.calcByType[this.type].perc = -0.3
            //     window.calPrices += -0.3

            // }

            // else {
            //     window.calcByType[this.type].perc += Number(percDiffValue.toFixed(2))
            //     window.calPrices += Number(percDiffValue)


            // }




            // console.log({ lastPrice, price })
            // console.log({ percDiffValue })

            // const price = lastPrice
            // let canvasHolder = this.$refs.canvasHolder
            // let canvas = this.$refs.canvas
            // canvasHolder.innerHTML = '';

            // canvasHolder.appendChild(canvas)    

            // const context = canvas.getContext('2d');
            // context.clearRect(0, 0, canvas.width, canvas.height);

            const percDiv = this.$refs.perc
            const percLinecDiv = this.$refs.percLine

            if (percDiffValue < -1 && !this.closedPrice) {
                // alert(percDiffValue)
                // alert(lastPrice)
                // this.sellBacktrack(lastPrice)
            }

            percDiv.textContent = percDiffValue + '%';





            let calcDiffLastPercChange = percDiffValue - this.lastPercChange
            calcDiffLastPercChange = Number(calcDiffLastPercChange.toFixed(2))

            if (symbol === 'EURUSD') {
                console.log({ symbol, calcDiffLastPercChange })
            }


            const $this = this

            function buildCanv() {


                let canvas = document.createElement('canvas')
                canvas.width = $this.canvasSize.width * $this.magnify
                canvas.height = $this.canvasSize.height * $this.magnify


                json = json
                    .splice(json.length - 150, json.length)
                candlestickChart = new pingpoliCandlestickChart(canvas);
                const t = new Date(posting_date).getTime()
                myCandlestickChart = new parseCandlestickChart(canvas, { price, t });
                for (var i = 0; i < json.length; ++i) {
                    candlestickChart.addCandlestick(new pingpoliCandlestick(json[i][0], json[i][1], json[i][4], json[i][2], json[i][3]));
                }
                candlestickChart.draw();

                window.myCandleArray = myCandlestickChart.draw(json);



                const dataURL = canvas.toDataURL()
                $this.imgSrc = dataURL


                const imgHolder = $this.$refs.figure
                // imgHolder.style.backgroundImage = "url('" + dataURL + "')";
                $this.$refs.img.src = dataURL

                // this.$refs.img.style.opacity = 0


                $this.img = $this.$refs.img


            }

            // console.log({calcDiffLastPercChange})


            // alert('yes')


            if (calcDiffLastPercChange >= 0.01) {
                // console.log({ calcDiffLastPercChange })
                // this.lastPrice = lastPrice
                this.lastPercChange = percDiffValue
                buildCanv()
                if (!this.closedPrice) this.highlightIncr('green', 0)
                this.priceDiffs.push(calcDiffLastPercChange)
                this.setPercChangeViewDiffs()
            }
            if (calcDiffLastPercChange <= -0.01) {
                // console.log({ calcDiffLastPercChange })
                // this.lastPrice = lastPrice
                this.lastPercChange = percDiffValue
                buildCanv()
                if (!this.closedPrice) this.highlightIncr('red', 0)
                this.priceDiffs.push(calcDiffLastPercChange)
                this.setPercChangeViewDiffs()
            }

            // buildCanv()


            let colorDiff = percDiffValue >= 0 ? 'green' : 'red';
            if (!percDiffValue) colorDiff = 'white'


            percDiv.style.color = colorDiff


            percLinecDiv.style.background = colorDiff

            const percDivWith = percDiffValue < 0 ? 0 - percDiffValue : percDiffValue

            percLinecDiv.style.width = (percDivWith * this.multiplyLineDiv) + "%"



            if (this.closedPrice) {
                this.$refs.heat.style.background = 'purple'

            }


            // const calcDiffLastPrce = percDiff(lastPrice,this.lastPrice) 


            // this.lastPrice = lastPrice
            // console.log({calcDiffLastPrce})







        },
        setComponentNotifyComp: function (data) {

            // if (this.closedPrice) {
            //     this.$refs.heat.style.background = 'purple'
            //     return
            // }
            console.log('setComponentNotifyComp')
            // console.log({$this:this})
            console.log({ $refs: this.$refs })
            console.log({ data })
            this.data = [...data]
            this.lastPrice = Number(data[data.length - 1][4])
            this.buildCanvase(data)
        }

    },


})




new Vue({
    el: '#app', data() {
        return {
            input: '',
        }
    }
})