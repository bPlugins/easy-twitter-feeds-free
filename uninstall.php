<?php
if ( ! defined( 'WP_UNINSTALL_PLUGIN' ) ) {
	exit;
}

// Options left by the opt-in screen of versions before 1.3.0.
delete_option( 'easy-twitter-feeds-opt_in' );
delete_option( 'easy-twitter-feeds-marketing-allowed' );
delete_option( 'easy-twitter-feeds-redirect' );
