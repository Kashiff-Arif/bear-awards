<!DOCTYPE html>

<html lang="en" dir="ltr">



<head>

    <title>B.E.A.R.-Awards</title>

    <meta charset="UTF-8">

    <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=0">

    <meta name="description" content="B.E.A.R.-Awards">
    <meta property="og:image" content="src/images/logo.svg">
    <meta name="robots" content="index, follow">
    <meta property="og:title" content="B.E.A.R. Awards - Recognition Solutions" />
    <meta property="og:description" content="Discover the B.E.A.R.-Awards celebrating excellence and innovation. Explore our awards program and see how we recognize outstanding achievements in the industry." />
    <link rel="icon" type="image/x-icon" href="src/images/logo.svg">
    <link rel="preload" fetchpriority="high" as="image" href="src/images/logo.svg">
        <link href="https://unpkg.com/aos@2.3.1/dist/aos.css" rel="stylesheet">
    <link href="src/dist/main.min.css" rel="stylesheet">

    <!-- Livereload script for development -->
    <script src="http://localhost:35751/livereload.js"></script> 
</head>

<?php

$pageClass = "";

if (isset($ishome)) {

    $pageClass .= " front-page";
}

if (isset($innerPages)) {

    $pageClass .= " inner-page";
}

?>





<body class="<?php echo trim($pageClass); ?>">


    <!-- modal -->

    <div class="modal custom-modal fade" tabindex="-1" role="dialog">

        <div class="modal-dialog modal-dialog-centered">

            <div class="modal-content">

                <button type="button" class="popup-cross-icon" data-bs-dismiss="modal" aria-hidden="true">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                        <path d="M20 20L4 4.00003M20 4L4.00002 20" stroke="#000000" stroke-width="2" stroke-linecap="round"/>
                    </svg>
                </button>

                <div class="modal-body">



                </div>

            </div>

        </div>

    </div>
    <?php include_once "includes/svg-icons.php"; ?>

    <main>

