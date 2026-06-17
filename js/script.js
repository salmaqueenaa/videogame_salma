window.onload = function () {

    const tableauObjects =
    document.querySelectorAll(".tableauViz");

    tableauObjects.forEach(function(viz){

        viz.style.width = "100%";
        viz.style.height = "1100px";

    });

};