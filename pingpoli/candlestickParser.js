/*
A single-file JavaScript class to draw candlestick charts.
Use at your own risk.
https://twitter.com/pingpoli
https://pingpoli.de
*/
function parseCandlestick(timestamp, open, close, high, low) {
    this.timestamp = parseInt(timestamp);
    this.open = parseFloat(open);
    this.close = parseFloat(close);
    this.high = parseFloat(high);
    this.low = parseFloat(low);
}



function parseCandlestickChart(symbol, buyPosition) {
    this.canvas = document.getElementById( symbol );

    this.buyPosition = buyPosition

    this.symbol= symbol
	this.width = parseInt( this.canvas.width );
	this.height = parseInt( this.canvas.height );
    // console.log({ width: this.width, height: this.height })


    this.candleWidth = 5;

    this.marginLeft = 40;
    this.marginRight = 100;
    this.marginTop = 10;
    this.marginBottom = 30;

    this.yStart = 0;
    this.yEnd = 0;
    this.yRange = 0;
    this.yPixelRange = this.height - this.marginTop - this.marginBottom;

    this.xStart = 0;
    this.xEnd = 0;
    this.xRange = 0;
    this.xPixelRange = this.width - this.marginLeft - this.marginRight;



    this.candlesticks = [];
}



parseCandlestickChart.prototype.addCandlestick = function (candlestick) {
    this.candlesticks.push(candlestick);
}


parseCandlestickChart.prototype.draw = function (json) {
    // alert('yes')

    for (var i = 0; i < json.length; ++i) {
        // candlestickChart.addCandlestick(new pingpoliCandlestick(json[i][0], json[i][1], json[i][4], json[i][2], json[i][3]));
        this.addCandlestick(new parseCandlestick(json[i][0], json[i][1], json[i][4], json[i][2], json[i][3]));
    }

    this.calculateYRange();
    this.calculateXRange();

    var candleCoordinates = []


    this.candleWidth = this.xPixelRange / this.candlesticks.length;
    this.candleWidth--;
    if (this.candleWidth % 2 == 0) this.candleWidth--;

    for (var i = 0; i < this.candlesticks.length; ++i) {
        var color = (this.candlesticks[i].close > this.candlesticks[i].open) ? 'g' : 'r';

        const [yStart, yEnd] = [this.yToPixelCoords(this.candlesticks[i].low), this.yToPixelCoords(this.candlesticks[i].high)]


        const [x, y, height] = [this.xToPixelCoords(this.candlesticks[i].timestamp) - Math.floor(this.candleWidth / 2), this.yToPixelCoords(this.candlesticks[i].open), this.yToPixelCoords(this.candlesticks[i].close) - this.yToPixelCoords(this.candlesticks[i].open)]

        var len = height < 0 ? 0 - height : height;

        candleCoordinates.push({
            closeP: {
                y: height > 0 ? y + len : y,
                x,
                
            },
            openP: {
                y: height < 0 ? y - len : y,
                x
            },
            highP: {
                y: yEnd,
                x,
                p: this.candlesticks[i].high
            },
            lowP: {
                y: yStart,
                x,
                p: this.candlesticks[i].low
            },
            color,
            len
        })

        
        
    }
    // const min = this.candlesticks.map(c => c.low).sort()[0]
    const min = this.candlesticks[49].low
    const lastCandleStick = this.candlesticks[this.candlesticks.length - 1]

    // console.log({buyPosition: this.buyPosition, lastCandleStick})
    const [yStartMin, yEndMin] = [this.yToPixelCoords(this.buyPosition.price), this.yToPixelCoords(lastCandleStick.close)]
    // const [yStartMin, yEndMin] = [this.yToPixelCoords(min), this.yToPixelCoords(min + (min * 0.02))]
    // console.log({candlesticks: this.candlesticks,candleCoordinates, min, yStartMin, yEndMin, this:this})


    const calcPriceDiff = this.buyPosition.price - lastCandleStick.close
    
    
    const [cy,cx] = [this.yToPixelCoords(this.buyPosition.price), this.xToPixelCoords(this.buyPosition.t)]


    var cs = document.getElementById(this.symbol)
    

    var ctx1 = cs.getContext("2d");
    // ctx1.clearRect(0, 0, this.width, this.height);


    // ctx1.lineWidth = 1.5;
    // ctx1.strokeStyle = "white";

    // ctx1.fillStyle = "white"

    // ctx1.arc(cx, cy, 0.2, 0, Math.PI * 2, true); // Trade point
    // ctx1.fill();
    // ctx1.stroke();

    
    // console.log({calcPriceDiff})

    var c = document.getElementById(this.symbol)
    var ctx = c.getContext("2d");
    ctx.beginPath();
    // ctx.lineWidth = "10";
    ctx.globalAlpha = 0.7
    ctx.fillStyle = calcPriceDiff > 0 ? "brown": "purple";
    ctx.rect(
        0, 
        yStartMin, 
        this.width, 
        (yEndMin - yStartMin),
        );
    // ctx.rect(x, y, width, height);
    ctx.fill();
    


    return candleCoordinates
}

parseCandlestickChart.prototype.calculateYRange = function () {
    for (var i = 0; i < this.candlesticks.length; ++i) {
        if (i == 0) {
            this.yStart = this.candlesticks[i].low;
            this.yEnd = this.candlesticks[i].high;
        }
        else {
            if (this.candlesticks[i].low < this.yStart) {
                this.yStart = this.candlesticks[i].low;
            }
            if (this.candlesticks[i].high > this.yEnd) {
                this.yEnd = this.candlesticks[i].high;
            }
        }
    }
    this.yRange = this.yEnd - this.yStart;
}



parseCandlestickChart.prototype.calculateXRange = function () {
    this.xStart = this.candlesticks[0].timestamp;
    this.xEnd = this.candlesticks[this.candlesticks.length - 1].timestamp;
    this.xRange = this.xEnd - this.xStart;
}



parseCandlestickChart.prototype.yToPixelCoords = function (y) {
    return this.height - this.marginBottom - (y - this.yStart) * this.yPixelRange / this.yRange;
}


parseCandlestickChart.prototype.xToPixelCoords = function (x) {
    return this.marginLeft + (x - this.xStart) * this.xPixelRange / this.xRange;
}



parseCandlestickChart.prototype.yToValueCoords = function (y) {
    return this.yStart + (this.height - this.marginBottom - y) * this.yRange / this.yPixelRange;
}



parseCandlestickChart.prototype.xToValueCoords = function (x) {
    return this.xStart + (x - this.marginLeft) * this.xRange / this.xPixelRange;
}

parseCandlestickChart.prototype.formatDate = function (date) {
    var day = date.getDate();
    if (day < 10) day = "0" + day;
    var month = date.getMonth() + 1;
    if (month < 10) month = "0" + month;
    var hours = date.getHours();
    if (hours < 10) hours = "0" + hours;
    var minutes = date.getMinutes();
    if (minutes < 10) minutes = "0" + minutes;
    return day + "." + month + "." + date.getFullYear() + " - " + hours + ":" + minutes;
}



parseCandlestickChart.prototype.roundPriceValue = function (value) {
    if (value > 1.0) return Math.round(value * 100) / 100;
    if (value > 0.001) return Math.round(value * 1000) / 1000;
    if (value > 0.00001) return Math.round(value * 100000) / 100000;
    if (value > 0.0000001) return Math.round(value * 10000000) / 10000000;
    else return Math.round(value * 1000000000) / 1000000000;
}