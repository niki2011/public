Vue.component('comp_zoom', {
    props: ['boughtData', 'setComponentNotify'],
    template: /*html*/`     
    <a  style="background-color: rgb(37, 37, 37);" class="load zoomdiv" target="_blank" :href="linkMulti" width="1024" height="542.5" :title="name">
            <div class="holder">
                <div ref="perc" class="float_divs"></div>
                <div class="float_divs">
                    <div ref="percLine"></div>
                </div>
                <div class="float_divs" style=""></div>
            </div>
            

            <figure ref="figure" class="zoom" @mouseleave="resetZoom"  @mousemove="zoom(event)"
                style=" background-position: 98.2% 59.7865%;">
  <img ref="img" src="">
</figure>
            <div ref="bottom_holder" class="holder bottom_holder">
                <div class="float_divs">Heat</div>
                

                <div  ref="puls" class="float_divs diffs">
         
                </div>        
    </a>
    
          
  `,
    data() {
        return {
            data: null,
            symbol: '',
            link: '',
            name: '',
            img: null,
            altKey: false,
            mousein: false,
            magnify: 3,
            canvasSize: {
                width: 240,
                height: 120,
            },
        }
    },


    mounted: function () {

        this.img = this.$refs.img
        this.$root.$on('sendImage',dataURL => {
            // console.log('sendImage')
            // console.log({imgSrc})
            // this.img.src = dataURL
            const imgHolder = this.$refs.figure
            imgHolder.style.backgroundImage = "url('" + dataURL + "')";
            this.img = this.$refs.img

            // this.toDataURL(img.src)
        })
        this.$root.$on('onZoom',e => {
            // console.log('sendImage')
            // this.img.src = img.toDataURL()
            this.zoomHandler(e, this.$refs.figure)
        })


        this.$root.$on('altup',arg => {
            // console.log('altup')
            this.altKey = false
            this.img.style.opacity = 1
        })

        this.$root.$on('altdown',arg => {
            // console.log('altup')
            this.altKey = true
            if (!this.mousein) return
            this.img.style.opacity = 0
            // this.addZoom(this.$refs.figure)
        })

        // this.$root.$on('altdown',arg => {
        //     // console.log('altup')
        //     this.altKey = true
        //     if (!this.mousein) return
        //     this.img.style.opacity = 0
        //     // this.addZoom(this.$refs.figure)
        // })


  


    },
   
    computed: {
        linkMulti() {

            return `http://localhost:3000/${this.link}/${encodeURIComponent(this.symbol)}?name=${this.name})`
        }

    },
    methods: {


        toDataURL: function(src) {
            var img = new Image();
            img.crossOrigin = 'Anonymous';
            const $this = this
            img.onload = function() {
              var canvas = document.createElement('CANVAS');
              var ctx = canvas.getContext('2d');
              var dataURL;
              canvas.height = this.naturalHeight;
              canvas.width = this.naturalWidth;
              ctx.drawImage(this, 0, 0);
              dataURL = canvas.toDataURL();
              $this.$refs.img.src = dataURL
              const imgHolder = $this.$refs.figure
              imgHolder.style.backgroundImage = "url('" + dataURL + "')";

              console.log({dataURL})
            //   callback(dataURL);
            };
            img.src = src;
            if (img.complete || img.complete === undefined) {
              img.src = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==";
              img.src = src;
            }
          },

        resetZoom: function (e) {
            // alert('resetZoom')
            this.img.style.opacity = 1
            this.mousein = false
            // e.offsetX = 0;
            // e.offsetY = 0;
        },
        

        zoomHandler: function(e,currentTarget){
            // console.log(e)
            // console.log('zoom')
            this.mousein = true

            if (!e.altKey) {
                this.img.style.opacity = 1
                // e.offsetX = 0;
                // e.offsetY = 0;
                // return
            }
            else {

                this.img.style.opacity = 0
                // return
                
            } 
            const zoomVal = 90
            var zoomer = currentTarget;
            e.offsetX ? offsetX = e.offsetX : offsetX = e.touches[0].pageX 
            e.offsetY ? offsetY = e.offsetY : offsetX = e.touches[0].pageX
            x = offsetX/zoomer.offsetWidth*zoomVal + 6
            y = offsetY/zoomer.offsetHeight*zoomVal
            y = y > 15 ? y+35 : y - 10

            zoomer.style.backgroundPosition = x + '% ' + y + '%';
          },

        zoom: function(e){
            // console.log(e)
            this.mousein = true

            if (!e.altKey) {
                this.img.style.opacity = 1
                // e.offsetX = 0;
                // e.offsetY = 0;
                // return
            }
            else {

                this.img.style.opacity = 0
                // return
                
            } 
            const zoomVal = 90
            var zoomer = e.currentTarget;
            e.offsetX ? offsetX = e.offsetX : offsetX = e.touches[0].pageX 
            e.offsetY ? offsetY = e.offsetY : offsetX = e.touches[0].pageX
            x = offsetX/zoomer.offsetWidth*zoomVal + 6
            y = offsetY/zoomer.offsetHeight*zoomVal - 3
            zoomer.style.backgroundPosition = x + '% ' + y + '%';
          },

        convertCanvasToImage: function (canvas) {
            // let canvas = document.getElementById("canvas");
            let image = new Image();
            image.src = canvas.toDataURL();
            const { width, height } = this.canvasSize
            image.width = width
            image.height = height
            image.style = "z-index:1000;"
            return image;
        },


        // (C) ATTACH FOLLOW ZOOM
        // window.onload = () => addZoom("zoomC");


        cloneCanvas: function (oldCanvas) {

            //create a new canvas
            var newCanvas = document.createElement('canvas');
            var context = newCanvas.getContext('2d');

            //set dimensions
            newCanvas.width = oldCanvas.width;
            newCanvas.height = oldCanvas.height;

            //apply the old canvas to the new one
            context.drawImage(oldCanvas, 0, 0);

            //return the new canvas
            return newCanvas;
        },


    },


})

